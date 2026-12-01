<?php

declare(strict_types=1);

namespace Drupal\neo_modal;

use Drupal\Component\Render\MarkupInterface;
use Drupal\Core\Cache\CacheableMetadata;
use Drupal\Core\Render\BubbleableMetadata;
use Drupal\Core\Render\Markup;
use Drupal\Core\Template\Attribute;
use Drupal\neo\Helpers\Str;
use Drupal\neo_icon\IconRepositoryTrait;
use Drupal\neo_settings\SettingsTrait;
use Twig\Markup as TwigMarkup;

/**
 * A modal.
 */
class Modal {

  use SettingsTrait;
  use IconRepositoryTrait;

  /**
   * The settings ID.
   *
   * @var string|null
   */
  protected string|null $settingsId = 'neo_modal.settings';

  /**
   * The libraries.
   *
   * @var array
   */
  protected array $libraries = [];

  /**
   * The trigger attributes.
   *
   * @var \Drupal\Core\Template\Attribute
   */
  protected Attribute $triggerAttributes;

  /**
   * The modal classes.
   *
   * @var array|null
   */
  protected array|null $modalClasses = NULL;

  /**
   * The append to selector.
   *
   * @var string|null
   */
  protected string|null $appendTo = NULL;

  /**
   * The append to closest selector.
   *
   * @var string|null
   */
  protected string|null $appendToClosest = NULL;

  /**
   * The color scheme of the modal.
   *
   * @var string|null
   */
  protected string|null $colorScheme = NULL;

  /**
   * If true, the color scheme will be inherited from the parent element.
   *
   * @var bool|null
   */
  protected bool|null $colorSchemeInherit = NULL;

  /**
   * The width of the modal.
   *
   * @var string|null
   */
  protected string|null $width = NULL;

  /**
   * The height of the modal.
   *
   * @var string|null
   */
  protected string|null $height = NULL;

  /**
   * The z-index of the modal.
   *
   * @var int|null
   */
  protected int|null $zIndex = NULL;

  /**
   * The displace top of the modal.
   *
   * @var string|null
   */
  protected string|null $displaceTop = NULL;

  /**
   * The displace right of the modal.
   *
   * @var string|null
   */
  protected string|null $displaceRight = NULL;

  /**
   * The displace bottom of the modal.
   *
   * @var string|null
   */
  protected string|null $displaceBottom = NULL;

  /**
   * The displace left of the modal.
   *
   * @var string|null
   */
  protected string|null $displaceLeft = NULL;

  /**
   * Whether the modal has a backdrop.
   *
   * @var bool|null
   */
  protected bool|null $backdrop = NULL;

  /**
   * Whether the modal has a header.
   *
   * @var bool|null
   */
  protected bool|null $header = NULL;

  /**
   * Whether the modal header placement is in the content.
   *
   * @var bool|null
   */
  protected bool|null $headerInContent = NULL;

  /**
   * Whether the modal has a footer.
   *
   * @var bool|null
   */
  protected bool|null $footer = NULL;

  /**
   * Whether the modal has a download link.
   *
   * @var bool|null
   */
  protected bool|null $downloadLink = NULL;

  /**
   * Whether the modal has a share link.
   *
   * @var bool|null
   */
  protected bool|null $shareLink = NULL;

  /**
   * Whether the modal has a copy link.
   *
   * @var bool|null
   */
  protected bool|null $copyLink = NULL;

  /**
   * Whether the modal content should scroll.
   *
   * @var bool|null
   */
  protected bool|null $contentScroll = NULL;

  /**
   * The title of the modal.
   *
   * @var string|null
   */
  protected string|null $title = NULL;

  /**
   * The subtitle of the modal.
   *
   * @var string|null
   */
  protected string|null $subtitle = NULL;

  /**
   * The icon of the modal.
   *
   * @var string|null
   */
  protected string|null $icon = NULL;

  /**
   * The icon of the modal, rendered.
   *
   * Set beside the icon's class whenever the icon is set from an icon the
   * icon repository knows, and preferred by the browser. A class alone can
   * only draw a font glyph whose stylesheet is on the page; the rendered icon
   * is whatever the icon library renders, inline SVG included.
   *
   * @var string|null
   */
  protected string|null $iconMarkup = NULL;

  /**
   * What rendering the icon bubbled: its attachments and cacheability.
   *
   * @var \Drupal\Core\Render\BubbleableMetadata|null
   */
  protected ?BubbleableMetadata $iconMetadata = NULL;

  /**
   * The image of the modal.
   *
   * @var string|null
   */
  protected $image = NULL;

  /**
   * The video of the modal.
   *
   * @var string|null
   */
  protected $video = NULL;

  /**
   * The iframe of the modal.
   *
   * @var string|null
   */
  protected $iframe = NULL;

  /**
   * The group of the modal.
   *
   * @var string|null
   */
  protected $group = NULL;

  /**
   * Whether to generate smart actions.
   *
   * @var bool|null
   */
  protected $smartActions = NULL;

  /**
   * The group of the modal.
   *
   * @var bool|null
   */
  protected $numeration = NULL;

  /**
   * The fit of the modal.
   *
   * @var bool|null
   */
  protected $fit = NULL;

  /**
   * Flag indicating whether the modal should be nested.
   *
   * @var bool|null
   */
  protected $nest = NULL;

  /**
   * The flag indicating whether the modal is draggable.
   *
   * @var bool|null
   */
  protected $drag = NULL;

  /**
   * The flag indicating whether an available input should be focused on open.
   *
   * @var bool|null
   */
  protected $inputFocus = NULL;

  /**
   * The flag indicating whether the body should be locked.
   *
   * @var bool|null
   */
  protected $bodyLock = NULL;

  /**
   * The close button placement.
   *
   * @var bool
   */
  protected $closeButton = NULL;

  /**
   * The content of the modal.
   *
   * @var array|string
   */
  protected $content = NULL;

  /**
   * The content padding of the modal.
   *
   * @var string|null
   */
  protected $contentPadding = NULL;

  /**
   * The placement of the modal.
   *
   * @var string|null
   */
  protected string|null $placement = NULL;

  /**
   * The element to attach the modal to.
   *
   * @var string|null
   */
  protected string|null $attach = NULL;

  /**
   * The content color of the modal.
   *
   * @var string|null
   */
  protected string|null $contentColor = NULL;

  /**
   * The content background color of the modal.
   *
   * @var string|null
   */
  protected string|null $contentColorBg = NULL;

  /**
   * The content footer color of the modal.
   *
   * @var string|null
   */
  protected string|null $contentFooterColor = NULL;

  /**
   * The content footer background color of the modal.
   *
   * @var string|null
   */
  protected string|null $contentFooterColorBg = NULL;

  /**
   * The header color of the modal.
   *
   * @var string|null
   */
  protected string|null $headerColor = NULL;

  /**
   * The header background color of the modal.
   *
   * @var string|null
   */
  protected string|null $headerColorBg = NULL;

  /**
   * The header animation in.
   *
   * @var string|null
   */
  protected string|null $headerAnimateIn = NULL;

  /**
   * The header animation in speed.
   *
   * @var string|null
   */
  protected string|null $headerAnimateInSpeed = NULL;

  /**
   * The header animation in delay.
   *
   * @var string|null
   */
  protected string|null $headerAnimateInDelay = NULL;

  /**
   * The header animation out.
   *
   * @var string|null
   */
  protected string|null $headerAnimateOut = NULL;

  /**
   * The header animation out speed.
   *
   * @var string|null
   */
  protected string|null $headerAnimateOutSpeed = NULL;

  /**
   * The header animation out delay.
   *
   * @var string|null
   */
  protected string|null $headerAnimateOutDelay = NULL;

  /**
   * The footer color of the modal.
   *
   * @var string|null
   */
  protected string|null $footerColor = NULL;

  /**
   * The footer background color of the modal.
   *
   * @var string|null
   */
  protected string|null $footerColorBg = NULL;

  /**
   * The overlay background color of the modal.
   *
   * @var string|null
   */
  protected string|null $backdropColorBg = NULL;

  /**
   * The box-shadow of the modal's panel and its outside header.
   *
   * @var string|null
   */
  protected string|null $shadow = NULL;

  /**
   * The border-radius of the header placed outside the panel.
   *
   * @var string|null
   */
  protected string|null $headerOutRadius = NULL;

  /**
   * The nav color of the modal.
   *
   * @var string|null
   */
  protected string|null $navColor = NULL;

  /**
   * The nav background color of the modal.
   *
   * @var string|null
   */
  protected string|null $navColorBg = NULL;

  /**
   * The loader color of the modal.
   *
   * @var string|null
   */
  protected string|null $loaderColor = NULL;

  /**
   * The loader background color of the modal.
   *
   * @var string|null
   */
  protected string|null $loaderColorBg = NULL;

  /**
   * The placement of the attached modal.
   *
   * @var string|null
   */
  protected string|null $attachPlacement = NULL;

  /**
   * The content animation in.
   *
   * @var string|null
   */
  protected string|null $contentAnimateIn = NULL;

  /**
   * The content animation in speed.
   *
   * @var string|null
   */
  protected string|null $contentAnimateInSpeed = NULL;

  /**
   * The content animation in delay.
   *
   * @var string|null
   */
  protected string|null $contentAnimateInDelay = NULL;

  /**
   * The content animation out.
   *
   * @var string|null
   */
  protected string|null $contentAnimateOut = NULL;

  /**
   * The content animation out speed.
   *
   * @var string|null
   */
  protected string|null $contentAnimateOutSpeed = NULL;

  /**
   * The content animation out delay.
   *
   * @var string|null
   */
  protected string|null $contentAnimateOutDelay = NULL;

  /**
   * Whether the body should transition scale.
   *
   * @var bool|null
   */
  protected bool|null $bodyTransitionScale = NULL;

  /**
   * Whether the body should transition blur.
   *
   * @var bool|null
   */
  protected bool|null $bodyTransitionBlur = NULL;

  /**
   * Trigger overlay content.
   *
   * @var mixed
   */
  protected $triggerOverlay = '';

  /**
   * Trigger overlay icon.
   *
   * @var string
   */
  protected $triggerOverlayIcon;

  /**
   * Trigger overlay attributes.
   *
   * @var array
   */
  protected $triggerOverlayAttributes;

  /**
   * The modal breakpoints.
   *
   * @var string|null
   */
  protected string|null $breakpoint = NULL;

  /**
   * Constructs a new Modal.
   *
   * @param string|array $content
   *   The content of the modal.
   * @param array $options
   *   The options.
   * @param string|null $preset
   *   The preset.
   */
  public function __construct($content = NULL, array $options = [], $preset = NULL) {
    $this->triggerAttributes = new Attribute([
      'class' => ['use-neo-modal'],
    ]);
    $options += $this->getSettings($options, $preset)->getDiffValues();
    if (!empty($options)) {
      $class = new \ReflectionClass($this);
      foreach ($options as $key => $option) {
        $method = 'set' . ucfirst(Str::camel($key));
        if (method_exists($this, $method)) {
          $param = (string) $class->getMethod($method)->getParameters()[0]->getType();
          $option = match ($param) {
            'string' => (string) $option,
            'int' => (int) $option,
            'bool' => (bool) $option,
            default => $option,
          };
          $this->$method($option);
        }
      }
    }
    if (!empty($options['scope'])) {
      $this->addModalClass('neo-modal--scoped');
    }
    if ($content) {
      $this->setContent($content);
    }
  }

  /**
   * Returns an array of modal placements.
   *
   * @return array
   *   An array of modal placements, where the keys represent the placement
   *   values and the values represent the human-readable labels.
   */
  public static function getPlacements():array {
    return [
      'center' => 'Center',
      'top' => 'Top',
      'top-start' => 'Top Start',
      'top-end' => 'Top End',
      'bottom' => 'Bottom',
      'bottom-start' => 'Bottom Start',
      'bottom-end' => 'Bottom End',
      'right' => 'Right',
      'right-start' => 'Right Start',
      'right-end' => 'Right End',
      'left' => 'Left',
      'left-start' => 'Left Start',
      'left-end' => 'Left End',
    ];
  }

  /**
   * Returns an array of modal attach placements.
   *
   * @return array
   *   An array of modal placements, where the keys represent the placement
   *   values and the values represent the human-readable labels.
   */
  public static function getAttachPlacements():array {
    return [
      '' => 'Auto',
      'auto-start' => 'Auto Start',
      'auto-end' => 'Auto End',
      'top' => 'Top',
      'top-start' => 'Top Start',
      'top-end' => 'Top End',
      'bottom' => 'Bottom',
      'bottom-start' => 'Bottom Start',
      'bottom-end' => 'Bottom End',
      'right' => 'Right',
      'right-start' => 'Right Start',
      'right-end' => 'Right End',
      'left' => 'Left',
      'left-start' => 'Left Start',
      'left-end' => 'Left End',
    ];
  }

  /**
   * Returns an array of modal in animations.
   *
   * @return array
   *   An array of modal animations, where the keys represent the animation
   *   values and the values represent the human-readable labels.
   */
  public static function getAnimationsIn():array {
    return [
      '' => 'None',
      'comingIn' => 'Coming In',
      'backInDown' => 'Back In Down',
      'backInLeft' => 'Back In Left',
      'backInRight' => 'Back In Right',
      'backInUp' => 'Back In Up',
      'bounceIn' => 'Bounce In',
      'bounceInDown' => 'Bounce In Down',
      'bounceInLeft' => 'Bounce In Left',
      'bounceInRight' => 'Bounce In Right',
      'bounceInUp' => 'Bounce In Up',
      'fadeIn' => 'Fade In',
      'fadeInDownSmall' => 'Fade In Down Small',
      'fadeInDown' => 'Fade In Down',
      'fadeInDownBig' => 'Fade In Down Big',
      'fadeInLeftSmall' => 'Fade In Left Small',
      'fadeInLeft' => 'Fade In Left',
      'fadeInLeftBig' => 'Fade In Left Big',
      'fadeInRightSmall' => 'Fade In Right Small',
      'fadeInRight' => 'Fade In Right',
      'fadeInRightBig' => 'Fade In Right Big',
      'fadeInUpSmall' => 'Fade In Up Small',
      'fadeInUp' => 'Fade In Up',
      'fadeInUpBig' => 'Fade In Up Big',
      'fadeInTopLeft' => 'Fade In Top Left',
      'fadeInTopRight' => 'Fade In Top Right',
      'fadeInBottomLeft' => 'Fade In Bottom Left',
      'fadeInBottomRight' => 'Fade In Bottom Right',
      'flipInX' => 'Flip In X',
      'flipInY' => 'Flip In Y',
      'lightSpeedInRight' => 'Light Speed In Right',
      'lightSpeedInLeft' => 'Light Speed In Left',
      'rotateIn' => 'Rotate In',
      'rotateInDownLeft' => 'Rotate In Down Left',
      'rotateInDownRight' => 'Rotate In Down Right',
      'rotateInUpLeft' => 'Rotate In Up Left',
      'rotateInUpRight' => 'Rotate In Up Right',
      'rollIn' => 'Roll In',
      'zoomIn' => 'Zoom In',
      'zoomInDown' => 'Zoom In Down',
      'zoomInLeft' => 'Zoom In Left',
      'zoomInRight' => 'Zoom In Right',
      'zoomInUp' => 'Zoom In Up',
      'slideInDown' => 'Slide In Down',
      'slideInLeft' => 'Slide In Left',
      'slideInRight' => 'Slide In Right',
      'slideInUp' => 'Slide In Up',
    ];
  }

  /**
   * Returns an array of modal out animations.
   *
   * @return array
   *   An array of modal animations, where the keys represent the animation
   *   values and the values represent the human-readable labels.
   */
  public static function getAnimationsOut():array {
    return [
      '' => 'None',
      'comingOut' => 'Coming Out',
      'backOutDown' => 'Back Out Down',
      'backOutLeft' => 'Back Out Left',
      'backOutRight' => 'Back Out Right',
      'backOutUp' => 'Back Out Up',
      // No plain 'bounceOut'. The neo catalog (neo/src/css/animate.css) ships
      // only the four directional variants below, so that class would start no
      // animation, animate() would never get its animationend, and the callback
      // that completes an out-animation would never run.
      'bounceOutDown' => 'Bounce Out Down',
      'bounceOutLeft' => 'Bounce Out Left',
      'bounceOutRight' => 'Bounce Out Right',
      'bounceOutUp' => 'Bounce Out Up',
      'fadeOut' => 'Fade Out',
      'fadeOutDownSmall' => 'Fade Out Down Small',
      'fadeOutDown' => 'Fade Out Down',
      'fadeOutDownBig' => 'Fade Out Down Big',
      'fadeOutLeftSmall' => 'Fade Out Left Small',
      'fadeOutLeft' => 'Fade Out Left',
      'fadeOutLeftBig' => 'Fade Out Left Big',
      'fadeOutRightSmall' => 'Fade Out Right Small',
      'fadeOutRight' => 'Fade Out Right',
      'fadeOutRightBig' => 'Fade Out Right Big',
      'fadeOutUpSmall' => 'Fade Out Up Small',
      'fadeOutUp' => 'Fade Out Up',
      'fadeOutUpBig' => 'Fade Out Up Big',
      'fadeOutTopLeft' => 'Fade Out Top Left',
      'fadeOutTopRight' => 'Fade Out Top Right',
      'fadeOutBottomLeft' => 'Fade Out Bottom Left',
      'fadeOutBottomRight' => 'Fade Out Bottom Right',
      'flipOutX' => 'Flip Out X',
      'flipOutY' => 'Flip Out Y',
      'lightSpeedOutRight' => 'Light Speed Out Right',
      'lightSpeedOutLeft' => 'Light Speed Out Left',
      'rotateOut' => 'Rotate Out',
      'rotateOutDownLeft' => 'Rotate Out Down Left',
      'rotateOutDownRight' => 'Rotate Out Down Right',
      'rotateOutUpLeft' => 'Rotate Out Up Left',
      'rotateOutUpRight' => 'Rotate Out Up Right',
      'rollOut' => 'Roll Out',
      'zoomOut' => 'Zoom Out',
      'zoomOutDown' => 'Zoom Out Down',
      'zoomOutLeft' => 'Zoom Out Left',
      'zoomOutRight' => 'Zoom Out Right',
      'zoomOutUp' => 'Zoom Out Up',
      'slideOutDown' => 'Slide Out Down',
      'slideOutLeft' => 'Slide Out Left',
      'slideOutRight' => 'Slide Out Right',
      'slideOutUp' => 'Slide Out Up',
    ];
  }

  /**
   * Returns an array of modal animations speed.
   *
   * @return array
   *   An array of modal animations, where the keys represent the animation
   *   values and the values represent the human-readable labels.
   */
  public static function getAnimationsSpeed():array {
    return [
      '' => 'Default',
      'slow' => 'Slow',
      'slower' => 'Slower',
      'slowest' => 'Slowest',
      'fast' => 'Fast',
      'faster' => 'Faster',
      'fastest' => 'Fastest',
    ];
  }

  /**
   * Returns an array of modal animations delay.
   *
   * @return array
   *   An array of modal animations, where the keys represent the animation
   *   values and the values represent the human-readable labels.
   */
  public static function getAnimationsDelay():array {
    return [
      '' => 'None',
      'default' => 'Default',
      'slow' => 'Slow',
      'slower' => 'Slower',
      'slowest' => 'Slowest',
      'fast' => 'Fast',
      'faster' => 'Faster',
      'fastest' => 'Fastest',
    ];
  }

  /**
   * Returns an array of modal header placements.
   *
   * @return array
   *   An array of modal header placements, where the keys represent the
   *   transition values and the values represent the human-readable labels.
   */
  public static function getHeaderPlacements():array {
    return [
      'start' => 'Start',
      'end' => 'End',
    ];
  }

  /**
   * Returns an array of modal close button placements.
   *
   * @return array
   *   An array of modal close button placements, where the keys represent the
   *   transition values and the values represent the human-readable labels.
   */
  public static function getCloseButtonPlacements():array {
    return [
      '' => 'None',
      'start' => 'Start',
      'end' => 'End',
      'start-out' => 'Start Outside',
      'end-out' => 'End Outside',
    ];
  }

  /**
   * Set the modal classes.
   *
   * @param string $classes
   *   The modal classes.
   *
   * @return $this
   */
  public function setModalClasses(string $classes):self {
    $this->modalClasses = explode(' ', $classes);
    return $this;
  }

  /**
   * Add a modal class.
   *
   * @param string $class
   *   The modal class.
   *
   * @return $this
   */
  public function addModalClass(string $class):self {
    $this->modalClasses[] = $class;
    return $this;
  }

  /**
   * Append to the closest selector.
   *
   * @param string $selector
   *   The selector.
   *
   * @return $this
   */
  public function setAppendTo(string $selector):self {
    $this->appendTo = $selector;
    return $this;
  }

  /**
   * Append to the closest selector.
   *
   * @param string $selector
   *   The selector.
   *
   * @return $this
   */
  public function setAppendToClosest(string $selector):self {
    $this->appendToClosest = $selector;
    return $this;
  }

  /**
   * Sets the color scheme of the modal.
   *
   * @param string $colorScheme
   *   The color scheme of the modal.
   * @param bool $inherit
   *   If TRUE, the color scheme will be inherited from the parent element.
   *
   * @return $this
   */
  public function setColorScheme(string $colorScheme, bool $inherit = TRUE):self {
    if (substr($colorScheme, 0, 7) !== 'scheme-') {
      $colorScheme = 'scheme-' . $colorScheme;
    }
    $this->colorScheme = str_replace('_', '-', $colorScheme);
    $this->colorSchemeInherit = $inherit;
    return $this;
  }

  /**
   * Sets whether the color scheme is inherited from the parent element.
   *
   * Previously reachable only as setColorScheme()'s second argument, which made
   * it impossible to set independently -- and impossible to set at all from an
   * options array. @see setDrag() for why the option-key spelling has to exist
   * as a method name.
   *
   * @param bool $inherit
   *   TRUE to inherit the color scheme from the parent element.
   *
   * @return $this
   */
  public function setColorSchemeInherit(bool $inherit = TRUE):self {
    $this->colorSchemeInherit = $inherit;
    return $this;
  }

  /**
   * Sets the width of the modal.
   *
   * @param string $value
   *   The width value.
   *
   * @return $this
   */
  public function setWidth(string $value):self {
    $this->width = $value;
    return $this;
  }

  /**
   * Sets the height of the modal.
   *
   * @param string $value
   *   The height value.
   *
   * @return $this
   */
  public function setHeight(string $value):self {
    $this->height = $value;
    return $this;
  }

  /**
   * Sets the z-index of the modal.
   *
   * @param int $value
   *   The z-index value.
   *
   * @return $this
   */
  public function setZindex(int $value):self {
    $this->zIndex = $value;
    return $this;
  }

  /**
   * Sets the displace left of the modal.
   *
   * @param string $value
   *   The displace left value. Example: 0px, 1rem.
   *
   * @return $this
   */
  public function setDisplaceTop(string $value):self {
    $this->displaceTop = $value;
    return $this;
  }

  /**
   * Sets the displace right of the modal.
   *
   * @param string $value
   *   The displace right value. Example: 0px, 1rem.
   *
   * @return $this
   */
  public function setDisplaceRight(string $value):self {
    $this->displaceRight = $value;
    return $this;
  }

  /**
   * Sets the displace bottom of the modal.
   *
   * @param string $value
   *   The displace bottom value. Example: 0px, 1rem.
   *
   * @return $this
   */
  public function setDisplaceBottom(string $value):self {
    $this->displaceBottom = $value;
    return $this;
  }

  /**
   * Sets the displace left of the modal.
   *
   * @param string $value
   *   The displace left value. Example: 0px, 1rem.
   *
   * @return $this
   */
  public function setDisplaceLeft(string $value):self {
    $this->displaceLeft = $value;
    return $this;
  }

  /**
   * Sets whether the modal has a backdrop.
   *
   * @param bool $backdrop
   *   TRUE if the modal has a backdrop, FALSE otherwise.
   *
   * @return $this
   */
  public function setBackdrop(bool $backdrop):self {
    $this->backdrop = $backdrop;
    return $this;
  }

  /**
   * Sets whether the modal has a header.
   *
   * @param bool $header
   *   TRUE if the modal has a header, FALSE otherwise.
   *
   * @return $this
   */
  public function setHeader(bool $header):self {
    $this->header = $header;
    return $this;
  }

  /**
   * Sets whether the modal header is in the content.
   *
   * @param bool $headerInContent
   *   TRUE if the modal header is in the content, FALSE otherwise.
   *
   * @return $this
   */
  public function setHeaderInContent(bool $headerInContent = TRUE):self {
    $this->headerInContent = $headerInContent;
    return $this;
  }

  /**
   * Sets whether the modal has a footer.
   *
   * @param bool $footer
   *   TRUE if the modal has a footer, FALSE otherwise.
   *
   * @return $this
   */
  public function setFooter(bool $footer):self {
    $this->footer = $footer;
    return $this;
  }

  /**
   * Sets whether the modal has a download link.
   *
   * @param bool $downloadLink
   *   TRUE if the modal has a download link, FALSE otherwise.
   *
   * @return $this
   */
  public function setDownloadLink(bool $downloadLink):self {
    $this->downloadLink = $downloadLink;
    return $this;
  }

  /**
   * Sets whether the modal has a share link.
   *
   * @param bool $shareLink
   *   TRUE if the modal has a share link, FALSE otherwise.
   *
   * @return $this
   */
  public function setShareLink(bool $shareLink):self {
    $this->shareLink = $shareLink;
    return $this;
  }

  /**
   * Sets whether the modal has a copy link.
   *
   * @param bool $copyLink
   *   TRUE if the modal has a copy link, FALSE otherwise.
   *
   * @return $this
   */
  public function setCopyLink(bool $copyLink):self {
    $this->copyLink = $copyLink;
    return $this;
  }

  /**
   * Sets the title of the modal.
   *
   * @param string $title
   *   The title of the modal.
   *
   * @return $this
   */
  public function setTitle(string $title):self {
    $this->title = $title;
    return $this;
  }

  /**
   * Sets the title of the modal with a dynamic icon.
   *
   * @param string $title
   *   The title of the modal.
   * @param array $prefix
   *   An array of icon prefixes.
   *
   * @return $this
   */
  public function setTitleWithDynamicIcon(string $title, $prefix = []):self {
    $this->title = $title;
    $icon = $this->loadIcon($title, NULL, NULL, $prefix);
    if ($icon) {
      $this->setIconFromInstance($icon);
    }
    return $this;
  }

  /**
   * Sets the subtitle of the modal.
   *
   * @param string $subtitle
   *   The subtitle of the modal.
   *
   * @return $this
   */
  public function setSubtitle(string $subtitle):self {
    $this->subtitle = $subtitle;
    return $this;
  }

  /**
   * Sets the icon of the modal.
   *
   * @param string $icon
   *   The icon of the modal. This is the full icon class.
   * @param array $prefix
   *   An array of icon prefixes.
   *
   * @return $this
   */
  public function setIcon(string $icon, $prefix = []):self {
    $icon = $this->loadIcon(NULL, $icon, NULL, $prefix);
    if ($icon) {
      $this->setIconFromInstance($icon);
    }
    return $this;
  }

  /**
   * Sets the icon of the modal from an icon the repository resolved.
   *
   * The class is kept for anything reading it, and the icon is rendered as
   * well, so the browser can show it as its library renders it rather than
   * rebuild it from the class. Rendering happens in isolation, because a modal
   * is often built outside any render (an AJAX response, a form build); what
   * that rendering bubbled is kept and handed on with the modal's own
   * attachments and cacheability.
   *
   * @param \Drupal\neo_icon\IconInterface $icon
   *   The icon.
   */
  protected function setIconFromInstance($icon):void {
    $this->setRawIcon($icon->getSelector());
    $this->addIconLibrary($icon);
    $build = $icon->render();
    $markup = (string) \Drupal::service('renderer')->renderInIsolation($build);
    if ($markup !== '') {
      $this->iconMarkup = $markup;
      $this->iconMetadata = BubbleableMetadata::createFromRenderArray($build);
    }
  }

  /**
   * Sets the rendered icon of the modal.
   *
   * @param string $markup
   *   The icon's markup. It is inserted as HTML, so it must come from the icon
   *   renderer or be otherwise trusted.
   *
   * @return $this
   */
  public function setIconMarkup(string $markup):self {
    $this->iconMarkup = $markup !== '' ? $markup : NULL;
    return $this;
  }

  /**
   * Attaches the stylesheet an icon needs.
   *
   * The icon reaches the browser as a bare class name, so nothing else pulls in
   * the font that renders it. neo_icon attaches only its *global* libraries on
   * page load, so an icon from a non-global set (light, duo, brands, solid)
   * renders as a blank glyph without this.
   *
   * The libraries are registered by neo_icon's hook_library_info_build(), so
   * they belong to the neo_icon extension -- naming them 'neo_modal/…' asks for
   * a library that does not exist and silently attaches nothing.
   *
   * @param \Drupal\neo_icon\IconInterface $icon
   *   The icon whose library should be attached.
   */
  protected function addIconLibrary($icon):void {
    $library = $icon->getLibrary();
    if (!$library) {
      return;
    }
    $name = 'neo_icon/' . $library->getLibraryName();
    if (!in_array($name, $this->libraries, TRUE)) {
      $this->libraries[] = $name;
    }
  }

  /**
   * Sets the icon of the modal.
   *
   * @param string $icon
   *   The icon of the modal. This is the full icon class.
   *
   * @return $this
   */
  public function setRawIcon(string $icon):self {
    $this->icon = $icon;
    // A class set by hand names a different icon than any markup rendered
    // before it, so the markup goes and the browser builds from the class.
    $this->iconMarkup = NULL;
    $this->iconMetadata = NULL;
    return $this;
  }

  /**
   * Sets the image of the modal.
   *
   * @param string $imageUrl
   *   The image of the modal.
   *
   * @return $this
   */
  public function setImage($imageUrl):self {
    $this->image = $imageUrl;
    return $this;
  }

  /**
   * Sets the video of the modal.
   *
   * @param string $videoUrl
   *   The video of the modal. Vimeo/YouTube/mp4/ogg/webm.
   *
   * @return $this
   */
  public function setVideo($videoUrl):self {
    $this->video = $videoUrl;
    return $this;
  }

  /**
   * Sets the iframe of the modal.
   *
   * @param string $iframeUrl
   *   The iframe of the modal.
   *
   * @return $this
   */
  public function setIframe($iframeUrl):self {
    $this->iframe = $iframeUrl;
    return $this;
  }

  /**
   * Sets the group of the modal.
   *
   * @param string $group
   *   The group of the modal.
   *
   * @return $this
   */
  public function setGroup($group):self {
    $this->group = $group;
    return $this;
  }

  /**
   * Sets whether the modal has smart actions.
   *
   * @param bool $smartActions
   *   TRUE if the modal has a smart actions, FALSE otherwise.
   *
   * @return $this
   */
  public function setSmartActions(bool $smartActions = TRUE):self {
    $this->smartActions = $smartActions;
    return $this;
  }

  /**
   * Sets whether the modal has numeration.
   *
   * @param bool $numeration
   *   TRUE if the modal has a numeration, FALSE otherwise.
   *
   * @return $this
   */
  public function setNumeration(bool $numeration = TRUE):self {
    $this->numeration = $numeration;
    return $this;
  }

  /**
   * Sets whether the modal is fit.
   *
   * Fit modals will try to fit the content to the screen.
   *
   * @param bool $fit
   *   TRUE if the modal has a fit, FALSE otherwise.
   *
   * @return $this
   */
  public function setFit(bool $fit = TRUE):self {
    $this->fit = $fit;
    return $this;
  }

  /**
   * Sets whether the modal should be nested.
   *
   * If TRUE, a modal will stack on top of another already-open modal.
   *
   * @param bool $nest
   *   TRUE if the modal is nested, FALSE otherwise.
   *
   * @return $this
   */
  public function setNest(bool $nest = TRUE):self {
    $this->nest = $nest;
    return $this;
  }

  /**
   * Sets whether the modal is draggable.
   *
   * @param bool $drag
   *   TRUE if the modal is draggable, FALSE otherwise.
   *
   * @return $this
   */
  public function setDraggable(bool $drag = TRUE):self {
    $this->drag = $drag;
    return $this;
  }

  /**
   * Sets whether the modal can be dragged.
   *
   * Named for the `drag` option key rather than for readability. The
   * constructor resolves an option to a setter by name
   * ('set' . ucfirst(Str::camel($key))), so without this alias a `drag` value
   * coming from a preset, a block's modal settings, a #modal render array or
   * the twig filter silently resolves to nothing and is dropped.
   *
   * @param bool $drag
   *   TRUE if the modal can be dragged, FALSE otherwise.
   *
   * @return $this
   */
  public function setDrag(bool $drag = TRUE):self {
    return $this->setDraggable($drag);
  }

  /**
   * Sets whether an available input should be focused on open.
   *
   * @param bool $inputFocus
   *   TRUE if an available input should be focused on open, FALSE otherwise.
   *
   * @return $this
   */
  public function setInputFocus(bool $inputFocus = TRUE):self {
    $this->inputFocus = $inputFocus;
    return $this;
  }

  /**
   * Sets whether the body should be locked.
   *
   * @param bool $bodyLock
   *   TRUE if the body should be locked, FALSE otherwise.
   *
   * @return $this
   */
  public function setBodyLock(bool $bodyLock = TRUE):self {
    $this->bodyLock = $bodyLock;
    return $this;
  }

  /**
   * Sets the close button placement.
   *
   * @param string|bool $value
   *   The close button placement value. Can be 'start', 'end', 'start-out'
   *   or 'end-out'. If FALSE, the close button will not be displayed.
   *
   * @return $this
   */
  public function setCloseButton(string $value):self {
    if (in_array($value, array_keys(static::getCloseButtonPlacements()))) {
      $this->closeButton = $value;
    }
    return $this;
  }

  /**
   * Sets the content of the modal.
   *
   * @param array|string $content
   *   The content of the modal.
   *
   * @return $this
   */
  public function setContent($content):self {
    $this->content = $content;
    return $this;
  }

  /**
   * Sets the content of the modal to scroll.
   *
   * @param bool $contentScroll
   *   TRUE if the content should scroll, FALSE otherwise.
   *
   * @return $this
   */
  public function setContentScroll(bool $contentScroll = TRUE):self {
    $this->contentScroll = $contentScroll;
    return $this;
  }

  /**
   * Returns the content of the modal.
   *
   * @return mixed
   *   The content of the modal.
   */
  public function getContent():mixed {
    return $this->content;
  }

  /**
   * Sets the content padding of the modal.
   *
   * @param string $value
   *   The padding value.
   *
   * @return $this
   */
  public function setContentPadding(string $value):self {
    $this->contentPadding = $value;
    return $this;
  }

  /**
   * Returns the placement of the modal.
   *
   * @return string
   *   The placement value.
   */
  public function getPlacement():string {
    return $this->placement ?: $this->getSettings()->getValue('placement');
  }

  /**
   * Sets the placement of the modal.
   *
   * @param string $value
   *   The placement value.
   *
   * @return $this
   */
  public function setPlacement(string $value):self {
    if (isset(static::getPlacements()[$value])) {
      $this->placement = $value;
    }
    return $this;
  }

  /**
   * Sets the placement to center.
   *
   * @return $this
   */
  public function setPlacementToCenter():self {
    return $this->setPlacement('center');
  }

  /**
   * Sets the placement to top.
   *
   * @return $this
   */
  public function setPlacementToTop():self {
    return $this->setPlacement('top');
  }

  /**
   * Sets the placement to top start.
   *
   * @return $this
   */
  public function setPlacementToTopStart():self {
    return $this->setPlacement('top-start');
  }

  /**
   * Sets the placement to top end.
   *
   * @return $this
   */
  public function setPlacementToTopEnd():self {
    return $this->setPlacement('top-end');
  }

  /**
   * Sets the placement to bottom.
   *
   * @return $this
   */
  public function setPlacementToBottom():self {
    return $this->setPlacement('bottom');
  }

  /**
   * Sets the placement to bottom start.
   *
   * @return $this
   */
  public function setPlacementToBottomStart():self {
    return $this->setPlacement('bottom-start');
  }

  /**
   * Sets the placement to bottom end.
   *
   * @return $this
   */
  public function setPlacementToBottomEnd():self {
    return $this->setPlacement('bottom-end');
  }

  /**
   * Sets the placement to right.
   *
   * @return $this
   */
  public function setPlacementToRight():self {
    return $this->setPlacement('right');
  }

  /**
   * Sets the placement to right start.
   *
   * @return $this
   */
  public function setPlacementToRightStart():self {
    return $this->setPlacement('right-start');
  }

  /**
   * Sets the placement to right end.
   *
   * @return $this
   */
  public function setPlacementToRightEnd():self {
    return $this->setPlacement('right-end');
  }

  /**
   * Sets the placement to left.
   *
   * @return $this
   */
  public function setPlacementToLeft():self {
    return $this->setPlacement('left');
  }

  /**
   * Sets the placement to left start.
   *
   * @return $this
   */
  public function setPlacementToLeftStart():self {
    return $this->setPlacement('left-start');
  }

  /**
   * Sets the placement to left end.
   *
   * @return $this
   */
  public function setPlacementToLeftEnd():self {
    return $this->setPlacement('left-end');
  }

  /**
   * Sets the element to attach the modal to.
   *
   * @param string $selector
   *   The selector. Example: h1.
   *
   * @return $this
   */
  public function setAttach(string $selector):self {
    $this->attach = $selector;
    return $this;
  }

  /**
   * Sets the attach placement of the modal.
   *
   * @param string $value
   *   The placement value.
   *
   * @return $this
   */
  public function setAttachPlacement(string $value):self {
    if (isset(static::getAttachPlacements()[$value])) {
      $this->attachPlacement = $value;
    }
    return $this;
  }

  /**
   * Sets the attach placement to auto.
   *
   * @return $this
   */
  public function setAttachPlacementToAuto():self {
    return $this->setAttachPlacement('auto');
  }

  /**
   * Sets the attach placement to auto start.
   *
   * @return $this
   */
  public function setAttachPlacementToAutoStart():self {
    return $this->setAttachPlacement('auto-start');
  }

  /**
   * Sets the attach placement to top.
   *
   * @return $this
   */
  public function setAttachPlacementToTop(): self {
    return $this->setAttachPlacement('top');
  }

  /**
   * Sets the attach placement to top start.
   *
   * @return $this
   */
  public function setAttachPlacementToTopStart(): self {
    return $this->setAttachPlacement('top-start');
  }

  /**
   * Sets the attach placement to top end.
   *
   * @return $this
   */
  public function setAttachPlacementToTopEnd(): self {
    return $this->setAttachPlacement('top-end');
  }

  /**
   * Sets the attach placement to bottom.
   *
   * @return $this
   */
  public function setAttachPlacementToBottom(): self {
    return $this->setAttachPlacement('bottom');
  }

  /**
   * Sets the attach placement to bottom start.
   *
   * @return $this
   */
  public function setAttachPlacementToBottomStart(): self {
    return $this->setAttachPlacement('bottom-start');
  }

  /**
   * Sets the attach placement to bottom end.
   *
   * @return $this
   */
  public function setAttachPlacementToBottomEnd(): self {
    return $this->setAttachPlacement('bottom-end');
  }

  /**
   * Sets the attach placement to right.
   *
   * @return $this
   */
  public function setAttachPlacementToRight(): self {
    return $this->setAttachPlacement('right');
  }

  /**
   * Sets the attach placement to right start.
   *
   * @return $this
   */
  public function setAttachPlacementToRightStart(): self {
    return $this->setAttachPlacement('right-start');
  }

  /**
   * Sets the attach placement to right end.
   *
   * @return $this
   */
  public function setAttachPlacementToRightEnd(): self {
    return $this->setAttachPlacement('right-end');
  }

  /**
   * Sets the attach placement to left.
   *
   * @return $this
   */
  public function setAttachPlacementToLeft(): self {
    return $this->setAttachPlacement('left');
  }

  /**
   * Sets the attach placement to left start.
   *
   * @return $this
   */
  public function setAttachPlacementToLeftStart(): self {
    return $this->setAttachPlacement('left-start');
  }

  /**
   * Sets the attach placement to left end.
   *
   * @return $this
   */
  public function setAttachPlacementToLeftEnd(): self {
    return $this->setAttachPlacement('left-end');
  }

  /**
   * Sets the body transition scale.
   *
   * @param bool $bodyTransitionScale
   *   TRUE if the body should transition scale, FALSE otherwise.
   *
   * @return $this
   */
  public function setBodyTransitionScale(bool $bodyTransitionScale = TRUE):self {
    $this->bodyTransitionScale = $bodyTransitionScale;
    return $this;
  }

  /**
   * Sets the body transition blur.
   *
   * @param bool $bodyTransitionBlur
   *   TRUE if the body should transition blur, FALSE otherwise.
   *
   * @return $this
   */
  public function setBodyTransitionBlur(bool $bodyTransitionBlur = TRUE):self {
    $this->bodyTransitionBlur = $bodyTransitionBlur;
    return $this;
  }

  /**
   * Sets the content animation in.
   *
   * @param string $value
   *   The animation value.
   *
   * @return $this
   */
  public function setContentAnimateIn(string $value):self {
    if (isset(static::getAnimationsIn()[$value])) {
      $this->contentAnimateIn = $value;
    }
    return $this;
  }

  /**
   * Sets the content animation in speed.
   *
   * @param string $value
   *   The speed value.
   *
   * @return $this
   */
  public function setContentAnimateInSpeed(string $value):self {
    if (isset(static::getAnimationsSpeed()[$value])) {
      $this->contentAnimateInSpeed = $value;
    }
    return $this;
  }

  /**
   * Sets the content animation in delay.
   *
   * @param string $value
   *   The delay value.
   *
   * @return $this
   */
  public function setContentAnimateInDelay(string $value):self {
    if (isset(static::getAnimationsDelay()[$value])) {
      $this->contentAnimateInDelay = $value;
    }
    return $this;
  }

  /**
   * Sets the content animation out.
   *
   * @param string $value
   *   The animation value.
   *
   * @return $this
   */
  public function setContentAnimateOut(string $value):self {
    if (isset(static::getAnimationsOut()[$value])) {
      $this->contentAnimateOut = $value;
    }
    return $this;
  }

  /**
   * Sets the content animation out speed.
   *
   * @param string $value
   *   The speed value.
   *
   * @return $this
   */
  public function setContentAnimateOutSpeed(string $value):self {
    if (isset(static::getAnimationsSpeed()[$value])) {
      $this->contentAnimateOutSpeed = $value;
    }
    return $this;
  }

  /**
   * Sets the content animation out delay.
   *
   * @param string $value
   *   The delay value.
   *
   * @return $this
   */
  public function setContentAnimateOutDelay(string $value):self {
    if (isset(static::getAnimationsDelay()[$value])) {
      $this->contentAnimateOutDelay = $value;
    }
    return $this;
  }

  /**
   * Merge trigger attributes.
   *
   * @param array $attributes
   *   An associative array of key-value pairs to be converted to attributes.
   */
  public function mergeTriggerAttributes($attributes = []):self {
    $attributes = new Attribute($attributes);
    $this->triggerAttributes->merge($attributes);
    return $this;
  }

  /**
   * Add trigger class.
   */
  public function addTriggerClass():self {
    $args = func_get_args();
    $this->triggerAttributes->addClass($args);
    return $this;
  }

  /**
   * Set the content color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setContentColor(string $color):self {
    $this->contentColor = $color;
    return $this;
  }

  /**
   * Set the content background color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setContentColorBg(string $color):self {
    $this->contentColorBg = $color;
    return $this;
  }

  /**
   * Set the content footer color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setContentFooterColor(string $color):self {
    $this->contentFooterColor = $color;
    return $this;
  }

  /**
   * Set the content footer background color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setContentFooterColorBg(string $color):self {
    $this->contentFooterColorBg = $color;
    return $this;
  }

  /**
   * Set the header color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setHeaderColor(string $color):self {
    $this->headerColor = $color;
    return $this;
  }

  /**
   * Set the header background color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setHeaderColorBg(string $color):self {
    $this->headerColorBg = $color;
    return $this;
  }

  /**
   * Sets the header animation in.
   *
   * @param string $value
   *   The animation value.
   *
   * @return $this
   */
  public function setHeaderAnimateIn(string $value):self {
    if (isset(static::getAnimationsIn()[$value])) {
      $this->headerAnimateIn = $value;
    }
    return $this;
  }

  /**
   * Sets the header animation in speed.
   *
   * @param string $value
   *   The speed value.
   *
   * @return $this
   */
  public function setHeaderAnimateInSpeed(string $value):self {
    if (isset(static::getAnimationsSpeed()[$value])) {
      $this->headerAnimateInSpeed = $value;
    }
    return $this;
  }

  /**
   * Sets the content animation in delay.
   *
   * @param string $value
   *   The delay value.
   *
   * @return $this
   */
  public function setHeaderAnimateInDelay(string $value):self {
    if (isset(static::getAnimationsDelay()[$value])) {
      $this->headerAnimateInDelay = $value;
    }
    return $this;
  }

  /**
   * Sets the header animation out.
   *
   * @param string $value
   *   The animation value.
   *
   * @return $this
   */
  public function setHeaderAnimateOut(string $value):self {
    if (isset(static::getAnimationsOut()[$value])) {
      $this->headerAnimateOut = $value;
    }
    return $this;
  }

  /**
   * Sets the header animation out speed.
   *
   * @param string $value
   *   The speed value.
   *
   * @return $this
   */
  public function setHeaderAnimateOutSpeed(string $value):self {
    if (isset(static::getAnimationsSpeed()[$value])) {
      $this->headerAnimateOutSpeed = $value;
    }
    return $this;
  }

  /**
   * Sets the header animation out delay.
   *
   * @param string $value
   *   The delay value.
   *
   * @return $this
   */
  public function setHeaderAnimateOutDelay(string $value):self {
    if (isset(static::getAnimationsDelay()[$value])) {
      $this->headerAnimateOutDelay = $value;
    }
    return $this;
  }

  /**
   * Set the footer color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setFooterColor(string $color):self {
    $this->footerColor = $color;
    return $this;
  }

  /**
   * Set the footer background color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setFooterColorBg(string $color):self {
    $this->footerColorBg = $color;
    return $this;
  }

  /**
   * Set the navigation color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setNavColor(string $color):self {
    $this->navColor = $color;
    return $this;
  }

  /**
   * Set the navigation background color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setNavColorBg(string $color):self {
    $this->navColorBg = $color;
    return $this;
  }

  /**
   * Sets the backdrop color.
   *
   * @param string $color
   *   The backdrop color.
   *
   * @return $this
   */
  public function setBackdropColor(string $color):self {
    $this->backdropColorBg = $color;
    return $this;
  }

  /**
   * Set the backdrop background color.
   *
   * Named for the `backdropColorBg` option key. @see setDrag() for why the
   * option-key spelling has to exist as a method name.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setBackdropColorBg(string $color):self {
    return $this->setBackdropColor($color);
  }

  /**
   * Set the shadow of the modal's panel.
   *
   * Applied to the panel (the content block the content animation moves) and
   * to a header placed outside it (`start-out` or `end-out`), which sits
   * against the panel's edge and reads as part of it. No shadow by default.
   *
   * @param string $shadow
   *   A CSS box-shadow value.
   *
   * @return $this
   */
  public function setShadow(string $shadow):self {
    $this->shadow = $shadow;
    return $this;
  }

  /**
   * Set the border-radius of a header placed outside the panel.
   *
   * Rounds the corners away from the panel so an outside close button reads
   * as a tab of it: `0 0.75rem 0.75rem 0` for `end-out`, `0.75rem 0 0 0.75rem`
   * for `start-out`. Square by default.
   *
   * @param string $radius
   *   A CSS border-radius value.
   *
   * @return $this
   */
  public function setHeaderOutRadius(string $radius):self {
    $this->headerOutRadius = $radius;
    return $this;
  }

  /**
   * Set the navigation color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setLoaderColor(string $color):self {
    $this->loaderColor = $color;
    return $this;
  }

  /**
   * Set the navigation background color.
   *
   * @param string $color
   *   The color.
   *
   * @return $this
   */
  public function setLoaderColorBg(string $color):self {
    $this->loaderColorBg = $color;
    return $this;
  }

  /**
   * Get the setting values.
   *
   * These are the values that differ from the global modal settings.
   *
   * @return array
   *   The setting values.
   */
  public function getValues(): array {
    $settings = [];

    if ($this->appendToClosest && $this->appendToClosest !== $this->getSettings()->getDiffConfigValue('appendToClosest')) {
      $settings['appendToClosest'] = $this->appendToClosest;
    }
    elseif ($this->appendTo && $this->appendTo !== $this->getSettings()->getDiffConfigValue('appendTo')) {
      $settings['appendTo'] = $this->appendTo;
    }
    if ($this->attach && $this->attach !== $this->getSettings()->getDiffConfigValue('attach')) {
      $settings['attach'] = $this->attach;
    }
    // Emitted independently of `attach`. Nesting it inside that branch meant a
    // modal whose attach selector happened to equal the configured one lost
    // its placement too, because the outer condition tests difference from
    // config rather than whether a value was set.
    if ($this->attachPlacement && $this->attachPlacement !== $this->getSettings()->getDiffConfigValue('attachPlacement')) {
      $settings['attachPlacement'] = $this->attachPlacement;
    }
    // Two independent options, not two branches of one choice. As an elseif,
    // setting both emitted only `header`: the first arm fires whenever header
    // merely *differs* from config, so headerInContent was silently dropped.
    if (!is_null($this->header) && (bool) $this->header !== (bool) $this->getSettings()->getConfigValue('header')) {
      $settings['header'] = (bool) $this->header ? 'true' : 'false';
    }
    if (!is_null($this->headerInContent) && (bool) $this->headerInContent !== (bool) $this->getSettings()->getConfigValue('headerInContent')) {
      $settings['headerInContent'] = (bool) $this->headerInContent ? 'true' : 'false';
    }
    if (!is_null($this->modalClasses)) {
      $value = implode(' ', $this->modalClasses);
      if ($value && $value !== $this->getSettings()->getDiffConfigValue('modalClasses')) {
        $settings['modalClasses'] = $value;
      }
    }
    // String options.
    foreach ([
      'colorScheme',
      'width',
      'height',
      'zIndex',
      'displaceTop',
      'displaceRight',
      'displaceBottom',
      'displaceLeft',
      'title',
      'subtitle',
      'icon',
      'iconMarkup',
      'image',
      'video',
      'iframe',
      'contentPadding',
      'placement',
      'group',
      'closeButton',
      'contentColor',
      'contentColorBg',
      'contentFooterColor',
      'contentFooterColorBg',
      'headerColor',
      'headerColorBg',
      'headerAnimateIn',
      'headerAnimateInSpeed',
      'headerAnimateInDelay',
      'headerAnimateOut',
      'headerAnimateOutSpeed',
      'headerAnimateOutDelay',
      'footerColor',
      'footerColorBg',
      'backdropColorBg',
      'shadow',
      'headerOutRadius',
      'navColor',
      'navColorBg',
      'loaderColor',
      'loaderColorBg',
      'contentAnimateIn',
      'contentAnimateInSpeed',
      'contentAnimateInDelay',
      'contentAnimateOut',
      'contentAnimateOutSpeed',
      'contentAnimateOutDelay',
    ] as $key) {
      if (!is_null($this->$key) && $this->$key !== $this->getSettings()->getDiffConfigValue($key)) {
        $settings[$key] = $this->$key;
      }
    }
    // Boolean options. The baseline for each comes from the shipped settings,
    // which is where these defaults are declared — restating them here meant
    // two copies that nothing kept in step, and a key missing from config (as
    // `backdrop` was) looked correct here while the settings form silently
    // discarded it.
    foreach ([
      'backdrop',
      'footer',
      'drag',
      'contentScroll',
      'smartActions',
      'numeration',
      'fit',
      'nest',
      'inputFocus',
      'bodyLock',
      'downloadLink',
      'shareLink',
      'copyLink',
      'bodyTransitionScale',
      'bodyTransitionBlur',
      // colorSchemeInherit is deliberately absent: it is a client-side option
      // with no settings-form entry, so it has no configured baseline and
      // falls back to FALSE below.
      'colorSchemeInherit',
    ] as $key) {
      // getConfigValue(), not getDiffConfigValue(): the latter reports a value
      // only when config *differs* from the shipped default, so for the usual
      // case of an untouched setting it returns nothing — which is exactly why
      // this loop used to carry its own copy of every default.
      if (!is_null($this->$key) && (bool) $this->$key !== (bool) $this->getSettings()->getConfigValue($key)) {
        $settings[$key] = (bool) $this->$key ? 'true' : 'false';
      }
    }
    return $settings;
  }

  /**
   * Returns the attributes for the modal trigger.
   *
   * @return \Drupal\Core\Template\Attribute
   *   The attributes.
   */
  public function getTriggerAttributes():Attribute {
    $attributes = $this->triggerAttributes;
    foreach ($this->getValues() as $key => $value) {
      $attributes->setAttribute('data-neo-modal-' . $key, $value);
    }
    if ($this->breakpoint) {
      $attributes->addClass(match($this->breakpoint) {
        'md' => 'md:hidden',
        'lg' => 'lg:hidden',
        default => NULL,
      });
    }
    return $attributes;
  }

  /**
   * Returns the attributes for the modal content.
   *
   * @return \Drupal\Core\Template\Attribute
   *   The attributes.
   */
  public function getModalAttributes():Attribute {
    $attributes = [];
    $attributes['class'][] = 'neo-modal--template';
    if ($this->breakpoint) {
      $attributes['class'][] = match($this->breakpoint) {
        'md' => 'md:!block',
        'lg' => 'lg:!block',
        default => NULL,
      };
    }
    return new Attribute($attributes);
  }

  /**
   * Returns the attachments for the modal.
   *
   * @return array
   *   The attachments.
   */
  public function getAttachments():array {
    $attachments = [];
    $attachments['library'][] = 'neo_modal/modal';
    foreach ($this->libraries as $library) {
      $attachments['library'][] = $library;
    }
    if ($this->iconMetadata) {
      $attachments = BubbleableMetadata::mergeAttachments($attachments, $this->iconMetadata->getAttachments());
    }
    if ($globalOptions = $this->getSettings()->getDiffConfigValues()) {
      $attachments['drupalSettings']['neoModal']['defaults'] = $globalOptions;
    }
    return $attachments;
  }

  /**
   * Set the trigger overlay.
   *
   * @param string $title
   *   The title of the overlay.
   * @param string $icon
   *   The icon of the overlay.
   * @param bool $iconOnly
   *   TRUE if the overlay has an icon only, FALSE otherwise.
   * @param array $attributes
   *   The attributes of the overlay.
   *
   * @return $this
   */
  public function setTriggerOverlay($title, $icon = NULL, $iconOnly = FALSE, $attributes = []):self {
    $this->triggerOverlay = $title;
    $this->triggerOverlayIcon = $icon;
    if ($iconOnly) {
      $attributes['class'][] = 'neo-modal--trigger-overlay-icon-only';
    }
    $this->triggerOverlayAttributes = $attributes;
    return $this;
  }

  /**
   * Set the breakpoint.
   *
   * @param string $breakpoint
   *   The breakpoint. Can be 'md' or 'lg'.
   *
   * @return $this
   */
  public function setBreakpoint(string $breakpoint):self {
    if (in_array($breakpoint, ['md', 'lg'])) {
      $this->breakpoint = $breakpoint;
    }
    return $this;
  }

  /**
   * Turns Twig's markup object into Drupal's.
   *
   * A Twig capture block ({% set x %}...{% endset %}) hands PHP a
   * \Twig\Markup, which is neither a string nor a Drupal MarkupInterface, so
   * the builders below would index it as a render array. Twig has already
   * escaped what it captured, so it is safe markup; wrapping it keeps it from
   * being escaped or XSS-filtered a second time. Only \Twig\Markup is treated
   * this way: an arbitrary \Stringable carries no such guarantee.
   *
   * @param mixed $build
   *   A string, markup object or render array.
   *
   * @return mixed
   *   The build, with a \Twig\Markup replaced by a Drupal Markup.
   */
  protected function normalizeMarkup(mixed $build): mixed {
    if ($build instanceof TwigMarkup) {
      return Markup::create((string) $build);
    }
    return $build;
  }

  /**
   * Prepare the build.
   *
   * @param string|array|\Drupal\Component\Render\MarkupInterface|\Twig\Markup $build
   *   The trigger: a string, markup object or render array.
   * @param array $triggerAttributes
   *   The trigger attributes.
   */
  protected function buildTrigger($build, array $triggerAttributes = []) {
    $build = $this->normalizeMarkup($build);
    if (is_string($build) || $build instanceof MarkupInterface) {
      $build = [
        '#markup' => $build,
      ];
    }
    if (empty($build['#type']) || in_array($build['#type'], [
      'markup',
      'plain_text',
      'neo_icon',
    ]) || !empty($build['#markup'])) {
      $attributes = $build['#attributes'] ?? [];
      $attributes['href'] = '';
      $attributes['onclick'] = 'return false;';
      $build = [
        '#type' => 'html_tag',
        '#tag' => 'a',
        '#attributes' => $attributes,
        'value' => $build,
      ];
    }
    if ($this->triggerOverlay && isset($build['#type'])) {
      $build['#attributes']['class'][] = 'has-neo-modal-trigger-overlay';
      $overlay = [
        '#theme' => 'neo_modal_trigger_overlay',
        '#title' => $this->triggerOverlay,
        '#attributes' => $this->triggerOverlayAttributes,
      ];
      if ($this->triggerOverlayIcon) {
        if ($icon = $this->loadIcon(NULL, $this->triggerOverlayIcon)) {
          $overlay['#icon'] = $icon->render();
          $this->addIconLibrary($icon);
        }
      }
      switch ($build['#type']) {
        case 'link':
          $build['#title'] = [
            'title' => $build['#title'],
            'overlay' => $overlay,
          ];
          break;

        default:
          $build['overlay'] = $overlay;
          break;
      }
    }
    $build['#attributes'] = $build['#attributes'] ?? [];
    $build['#attributes']['class'][] = 'neo-modal--trigger';
    $attribute = new Attribute($build['#attributes']);
    $attribute->merge($this->getTriggerAttributes());
    if ($triggerAttributes) {
      $attribute->merge(new Attribute($triggerAttributes));
    }
    $build['#attributes'] = $attribute->toArray();
    // Merged through core's own API rather than assigned key by key. `library`
    // is a LIST, so writing $build['#attached']['library'][$key] overwrote
    // whatever the caller already had at index 0 and 1; drupalSettings was
    // likewise replaced two levels deep rather than merged. mergeAttachments()
    // knows the per-type rules, so the shape of #attached stops being this
    // method's problem.
    $build['#attached'] = BubbleableMetadata::mergeAttachments(
      $build['#attached'] ?? [],
      $this->getAttachments()
    );
    // The rendered icon travels in an attribute, so whatever caches the
    // trigger has to know what the icon depended on.
    if ($this->iconMetadata) {
      CacheableMetadata::createFromRenderArray($build)
        ->merge(CacheableMetadata::createFromObject($this->iconMetadata))
        ->applyTo($build);
    }
    return $build;
  }

  /**
   * Build the content.
   *
   * @param string|array|\Drupal\Component\Render\MarkupInterface|\Twig\Markup $build
   *   The modal content.
   * @param string $tag
   *   The tag. If empty, will be 'template'.
   *
   * @return array
   *   The renderable array.
   */
  public function buildContent(mixed $build = NULL, $tag = 'template'):array {
    $build = $this->normalizeMarkup($build ?? $this->content);
    if (is_string($build) || $build instanceof MarkupInterface) {
      $build = [
        '#type' => 'markup',
        '#markup' => $build,
      ];
    }
    if (isset($this->breakpoint)) {
      // If we are using breakpoints, we cannot use template tag.
      $tag = 'div';
    }
    $build['#prefix'] = Markup::create('<' . $tag . (string) $this->getModalAttributes() . '>');
    $build['#suffix'] = Markup::create('</' . $tag . '>');
    return $build;
  }

  /**
   * Apply the modal to a renderable array.
   *
   * @param string|array $build
   *   The renderable array.
   * @param array $attributes
   *   The attributes.
   */
  public function applyTo(mixed &$build, array $attributes = []):void {
    $build = $this->buildTrigger($build, $attributes);
    $build = [
      'trigger' => $build,
    ];
    if (!empty($this->content)) {
      $build['modal'] = $this->buildContent($this->content);
    }
  }

  /**
   * Apply the modal to a elements within a form.
   *
   * @param string|array $trigger
   *   The trigger renderable array.
   * @param array $content
   *   The content renderable array.
   */
  public function applyToForm(mixed &$trigger, array &$content):void {
    // Currently we copy the modal content back into the form on close or beofre
    // modal butto submit. This may cause issues when non-simple form elements.
    // Uncommenting the following line will keep the modal content within the
    // form and can be turned back on if issues arise. However, keeping it
    // commented makes things a bit more clean and predictable.
    // $this->setAppendToClosest('form');.
    $trigger = $this->buildTrigger($trigger);
    $content = $this->buildContent($content, 'div');
  }

}
