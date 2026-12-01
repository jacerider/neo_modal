<?php

declare(strict_types=1);

namespace Drupal\Tests\neo_modal\Kernel;

use Drupal\KernelTests\KernelTestBase;
use Drupal\neo_modal\Modal;
use Drupal\neo_modal\TwigExtension;
use PHPUnit\Framework\Attributes\Group;
use Twig\Markup as TwigMarkup;

/**
 * Tests the twig neo_modal function and filter.
 *
 * The neo_modal() *function* builds a modal whose body comes from its options
 * — an image, a video, an iframe, an attached element — so it has no inline
 * content. It used to pass the literal string 'Modal Content' as the body,
 * which meant applyTo() emitted a <template> carrying those words next to
 * every trigger. For the media options the JS discards it, but for any other
 * option set the modal rendered the words "Modal Content" as its body.
 */
#[Group('neo_modal')]
class TwigExtensionTest extends KernelTestBase {

  /**
   * {@inheritdoc}
   */
  protected static $modules = [
    'system',
    'user',
    'neo',
    'neo_settings',
    'neo_tooltip',
    'neo_modal',
  ];

  /**
   * {@inheritdoc}
   */
  protected function setUp(): void {
    parent::setUp();
    $this->installConfig(['neo_modal']);
  }

  /**
   * The function emits no placeholder body.
   */
  public function testRenderModalEmitsNoPlaceholderContent(): void {
    $trigger = ['#markup' => 'Open'];
    $build = TwigExtension::renderModal($trigger, ['video' => 'https://youtu.be/abc123']);

    $this->assertStringNotContainsString(
      'Modal Content',
      print_r($build, TRUE),
      'No placeholder text is rendered as the modal body.'
    );
  }

  /**
   * The function builds no content branch when it has no content.
   *
   * Modal already models "no inline content" as NULL, and applyTo() then emits
   * the trigger alone rather than a trigger plus an empty content template.
   */
  public function testRenderModalBuildsNoContentBranch(): void {
    $trigger = ['#markup' => 'Open'];
    $build = TwigExtension::renderModal($trigger, ['video' => 'https://youtu.be/abc123']);

    $this->assertArrayNotHasKey('modal', $build);
  }

  /**
   * The filter still carries the piped content through as the modal body.
   *
   * The filter's content is real, so removing the function's placeholder must
   * not have disturbed it.
   */
  public function testFilterModalKeepsItsContent(): void {
    $trigger = ['#markup' => 'Open'];
    $build = TwigExtension::filterModal('Some body copy', $trigger);

    $this->assertStringContainsString(
      'Some body copy',
      print_r($build, TRUE),
      'The filter still renders the content it was piped.'
    );
  }

  /**
   * The function takes a Twig capture block as its trigger.
   *
   * {% set card %}...{% endset %} hands PHP a \Twig\Markup. The trigger builder
   * only knew strings and Drupal markup, so it indexed the object as a render
   * array and threw "Cannot use object of type Twig\Markup as array".
   */
  public function testRenderModalAcceptsTwigMarkupTrigger(): void {
    $trigger = new TwigMarkup('<div class="card">Tom &amp; Jerry</div>', 'UTF-8');
    $build = TwigExtension::renderModal($trigger, ['video' => 'https://youtu.be/abc123']);
    $html = $this->renderHtml($build);

    $this->assertStringContainsString('<div class="card">', $html, 'The captured markup is not escaped.');
    $this->assertStringContainsString('Tom &amp; Jerry', $html, 'Already-escaped text is not escaped again.');
    $this->assertStringContainsString('<a', $html, 'The markup is wrapped in a link trigger.');
  }

  /**
   * A captured trigger keeps an inline SVG icon in the function and filter.
   *
   * Drupal's admin XSS filter, which a plain '#markup' string goes through,
   * strips <svg>. Captured markup was escaped by Twig already, so it is passed
   * on as safe markup instead.
   */
  public function testTwigMarkupTriggerKeepsSvg(): void {
    $svg = '<svg viewBox="0 0 16 16"><path d="M0 0h16v16H0z"/></svg>';
    $trigger = new TwigMarkup('<span>' . $svg . 'Play</span>', 'UTF-8');

    $function = $this->renderHtml(TwigExtension::renderModal($trigger, ['video' => 'https://youtu.be/abc123']));
    $this->assertStringContainsString('<svg', $function, 'neo_modal() keeps the icon.');

    $filter = $this->renderHtml(TwigExtension::filterModal('Body', $trigger));
    $this->assertStringContainsString('<svg', $filter, 'The neo_modal filter keeps the icon.');
  }

  /**
   * Modal content may also be a \Twig\Markup.
   */
  public function testBuildContentAcceptsTwigMarkup(): void {
    $modal = new Modal(NULL, ['scope' => TRUE]);
    $build = $modal->buildContent(new TwigMarkup('<p class="body">Tom &amp; Jerry</p>', 'UTF-8'), 'div');
    $html = $this->renderHtml($build);

    $this->assertStringContainsString('<p class="body">Tom &amp; Jerry</p>', $html);
  }

  /**
   * Strings and render arrays still work as triggers.
   */
  public function testRenderModalStillAcceptsStringsAndArrays(): void {
    $string = $this->renderHtml(TwigExtension::renderModal('Open', ['video' => 'https://youtu.be/abc123']));
    $this->assertStringContainsString('Open', $string);

    $array = $this->renderHtml(TwigExtension::renderModal(['#markup' => 'Open array'], ['video' => 'https://youtu.be/abc123']));
    $this->assertStringContainsString('Open array', $array);
  }

  /**
   * Captured content is never compiled as a Twig template.
   *
   * The filter used to turn a \Twig\Markup body into an inline_template, so
   * whatever text the capture held was compiled and run. A form captured with
   * {% set %} re-renders a visitor's submitted values, so a visitor could
   * type Twig and have it executed, or type a stray "{%" and take the page
   * down with a Twig syntax error. This goes through Drupal's real Twig
   * rendering, as a theme template would.
   */
  public function testFilterDoesNotCompileCapturedContent(): void {
    $template = '{% set body %}<input value="{{ text }}">{% endset %}{{ body|neo_modal("Open") }}';

    $html = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => $template,
      '#context' => ['text' => '{{ 7 * 191 }}'],
    ]);
    $this->assertStringNotContainsString('1337', $html, 'Captured text is not executed as Twig.');
    $this->assertStringContainsString('value="{{ 7 * 191 }}"', $html, 'Captured text is printed as text.');

    $html = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => $template,
      '#context' => ['text' => 'oops {% here'],
    ]);
    $this->assertStringContainsString('value="oops {% here"', $html, 'A stray tag does not break rendering.');
  }

  /**
   * Captured content keeps its markup, an <svg> and form fields included.
   */
  public function testFilterKeepsCapturedMarkup(): void {
    $html = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => '{% set body %}<svg viewBox="0 0 1 1"></svg><input name="q">{% endset %}{{ body|neo_modal("Open") }}',
    ]);

    $this->assertStringContainsString('<svg viewBox="0 0 1 1"></svg>', $html);
    $this->assertStringContainsString('<input name="q">', $html);
  }

  /**
   * A plain string piped to the filter is text, not HTML.
   *
   * Twig does not escape a filter's input, and the filter marked any string
   * safe, so a string an editor typed (rhls full_location pipes a `string`
   * prop) reached the page as raw HTML.
   */
  public function testFilterEscapesPlainString(): void {
    $html = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => '{{ text|neo_modal("Open") }}',
      '#context' => ['text' => 'Hi <img src=x onerror=alert(1)>'],
    ]);
    $this->assertStringNotContainsString('<img src=x', $html, 'The string is not markup.');
    $this->assertStringContainsString('Hi &lt;img src=x onerror=alert(1)&gt;', $html, 'It is printed as text.');
  }

  /**
   * Input Twig knows is markup still renders as markup.
   *
   * Covers `|raw` (and so `include()` and other safe functions), a capture
   * and a render array: the ways templates across sites pipe real HTML in.
   */
  public function testFilterKeepsKnownMarkup(): void {
    $html = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => '{{ raw|raw|neo_modal("A") }}{% set cap %}<em>CAPTURED</em>{% endset %}{{ cap|neo_modal("B") }}{{ arr|neo_modal("C") }}',
      '#context' => [
        'raw' => '<strong>RAW</strong>',
        'arr' => ['#markup' => '<b>ARRAY</b>'],
      ],
    ]);
    $this->assertStringContainsString('<strong>RAW</strong>', $html);
    $this->assertStringContainsString('<em>CAPTURED</em>', $html);
    $this->assertStringContainsString('<b>ARRAY</b>', $html);
  }

  /**
   * Options-only content is the function's job; the filter skips empty content.
   *
   * The filter escapes its input before it sees it (`pre_escape`), so an
   * empty render array reaches it as an empty string, and empty content
   * renders nothing: an empty description must not leave a button that opens
   * an empty modal. A modal whose body comes from its options (iframe, video)
   * is what `neo_modal()` is for; jost's course_header used to pipe
   * `{'#markup': ''}` to the filter to get one.
   */
  public function testOptionsOnlyModalUsesTheFunction(): void {
    $filter = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => "{{ {'#markup': ''}|neo_modal('Open it', {iframe: '/somewhere'}) }}",
    ]);
    $this->assertStringNotContainsString('Open it', $filter, 'Empty content renders nothing.');

    $function = $this->renderHtml([
      '#type' => 'inline_template',
      '#template' => "{{ neo_modal('Open it', {iframe: '/somewhere'}, 'media', {class: ['btn']}) }}",
    ]);
    $this->assertStringContainsString('Open it', $function);
    $this->assertStringContainsString('use-neo-modal', $function);
  }

  /**
   * Renders a build to a string.
   */
  private function renderHtml(array $build): string {
    return (string) $this->container->get('renderer')->renderInIsolation($build);
  }

}
