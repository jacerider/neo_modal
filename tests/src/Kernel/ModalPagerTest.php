<?php

declare(strict_types=1);

namespace Drupal\Tests\neo_modal\Kernel;

use Drupal\Core\EventSubscriber\MainContentViewSubscriber;
use Drupal\Core\Pager\PagerPreprocess;
use Drupal\KernelTests\KernelTestBase;
use Drupal\views\ViewExecutable;
use PHPUnit\Framework\Attributes\Group;

/**
 * A view's AJAX pager in a modal keeps the view's binding alone.
 *
 * Core gives every pager rendered for a modal `use-ajax` links. On a view
 * that pages over AJAX that sent a second request per click, for the page
 * under the modal, which replaced the view.
 */
#[Group('neo_modal')]
class ModalPagerTest extends KernelTestBase {

  /**
   * {@inheritdoc}
   */
  protected static $modules = [
    'system',
    'user',
    'views',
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
    $this->container->get('request_stack')->getCurrentRequest()->query
      ->set(MainContentViewSubscriber::WRAPPER_FORMAT, 'drupal_modal');
    $this->container->get('pager.manager')->createPager(100, 10);
  }

  /**
   * Builds a pager's variables the way core does, in a modal request.
   */
  protected function pager(bool $ajaxView): array {
    $view = $this->createMock(ViewExecutable::class);
    $view->method('ajaxEnabled')->willReturn($ajaxView);
    $variables = [
      'view' => $view,
      'pager' => [
        '#element' => 0,
        '#parameters' => [],
        '#quantity' => 9,
        '#route_name' => '<none>',
        '#tags' => [],
      ],
    ];
    neo_modal_preprocess_views_view($variables);
    $pager = ['pager' => $variables['pager']];
    $this->container->get(PagerPreprocess::class)->preprocessPager($pager);
    neo_modal_preprocess_pager($pager);
    return $pager;
  }

  /**
   * The links of a view that pages over AJAX are not modal links.
   */
  public function testAjaxViewPager(): void {
    $items = $this->pager(TRUE)['items'];
    $links = array_merge([$items['next'], $items['last']], $items['pages']);
    foreach ($links as $link) {
      $this->assertFalse($link['attributes']->hasClass('use-ajax'));
      $this->assertFalse($link['attributes']->hasAttribute('data-dialog-type'));
      $this->assertFalse($link['attributes']->hasAttribute('data-accepts'));
    }
  }

  /**
   * Any other pager in a modal keeps core's modal links.
   */
  public function testOtherPager(): void {
    $items = $this->pager(FALSE)['items'];
    $this->assertTrue($items['next']['attributes']->hasClass('use-ajax'));
    $this->assertSame('modal', $items['next']['attributes']['data-dialog-type']->value());
  }

}
