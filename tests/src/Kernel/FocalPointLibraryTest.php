<?php

declare(strict_types=1);

namespace Drupal\Tests\neo_modal\Kernel;

use Drupal\KernelTests\KernelTestBase;
use PHPUnit\Framework\Attributes\Group;

/**
 * Focal point gets the jQuery UI widgets it needs, in load order.
 *
 * It takes them from core's dialog, which neo_modal replaces.
 */
#[Group('neo_modal')]
class FocalPointLibraryTest extends KernelTestBase {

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
   * Each script is listed after the ones it uses, and none has a weight.
   */
  public function testWidgetsLoadBeforeFocalPoint(): void {
    $libraries = [
      'drupal.focal_point' => ['js' => ['js/focal_point.js' => []]],
    ];
    neo_modal_library_info_alter($libraries, 'focal_point');
    $js = $libraries['drupal.focal_point']['js'];

    $this->assertSame(
      ['mouse-min.js', 'draggable-min.js', 'focal_point.js'],
      array_map('basename', array_keys($js)),
    );
    // Drupal 11.5 ignores a weight and deprecates it.
    foreach ($js as $file => $options) {
      $this->assertArrayNotHasKey('weight', $options, $file);
    }
    foreach (array_slice(array_keys($js), 0, 2) as $file) {
      $this->assertFileExists(DRUPAL_ROOT . $file);
    }
  }

}
