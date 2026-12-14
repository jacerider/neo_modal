<?php

declare(strict_types=1);

namespace Drupal\Tests\neo_modal\Kernel;

use Drupal\KernelTests\KernelTestBase;
use PHPUnit\Framework\Attributes\Group;

/**
 * Tests dialog options that travel through the browser.
 *
 * A modal link, and an ajax redirect opened as a modal, hand their options to
 * Drupal.ajax(), which posts them with the request. The openDialog command
 * that answers is where they are resolved.
 *
 * @see neo_modal_ajax_render_alter()
 */
#[Group('neo_modal')]
class DialogPostedOptionsTest extends KernelTestBase {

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
   * A posted 'false' switches an option off.
   */
  public function testPostedFalseIsFalse(): void {
    $this->assertTrue(
      (bool) $this->config('neo_modal.settings')->get('header'),
      'neo_modal.settings ships header as TRUE.'
    );
    $data = [
      [
        'command' => 'openDialog',
        'selector' => '#drupal-modal',
        'data' => '<p>Body</p>',
        'dialogOptions' => [
          'neo' => ['header' => 'false', 'smartActions' => 'false'],
        ],
      ],
    ];
    neo_modal_ajax_render_alter($data);

    $settings = $data[0]['settings'];
    $this->assertFalse($settings['header'] ?? NULL);
    $this->assertFalse($settings['smartActions'] ?? FALSE);
  }

  /**
   * A redirect keeps its options, preset included, for the next request.
   */
  public function testRedirectOptionsAreNotResolvedEarly(): void {
    $options = ['preset' => 'neo_modal_example', 'smartActions' => FALSE];
    $data = [
      [
        'command' => 'ajaxRedirect',
        'data' => [
          'url' => '/cart',
          'dialogType' => 'modal',
          'dialog' => ['neo' => $options],
        ],
      ],
    ];
    neo_modal_ajax_render_alter($data);

    $this->assertSame($options, $data[0]['data']['dialog']['neo']);
  }

}
