import { Signal } from './signal';

class NeoModal {

  protected options:neoModal.NeoModalOptions;
  protected originalOptions:neoModal.NeoModalOptions|null = null;
  protected static colorDefaults:neoModal.NeoModalColorOptions = {
    contentColor: '',
    contentColorBg: '',
    contentFooterColor: '',
    contentFooterColorBg: '',
    headerColor: '',
    headerColorBg: '',
    footerColor: '',
    footerColorBg: '',
    loaderColor: '',
    loaderColorBg: '',
    backdropColorBg: '',
    navColor: '',
    navColorBg: '',
  };
  // Written onto the modal as `--modal-*` custom properties alongside the
  // colours: `shadow` is `--modal-shadow`, `headerOutRadius` is
  // `--modal-header-out-radius`.
  protected static styleDefaults:neoModal.NeoModalStyleOptions = {
    shadow: '',
    headerOutRadius: '',
  };
  protected static defaults:neoModal.NeoModalOptions = Object.assign({}, {
    appendTo: null,
    appendToClosest: null,
    wrapperClasses: null,
    modalClasses: null,
    colorScheme: 'scheme--reset',
    colorSchemeInherit: false,
    trigger: null,
    triggerBind: true,
    placement: 'center',
    width: 'auto',
    height: 'auto',
    zIndex: null,
    displaceTop: '',
    displaceRight: '',
    displaceBottom: '',
    displaceLeft: '',
    image: null,
    video: null,
    iframe: null,
    group: null,
    fit: false,
    nest: true,
    drag: true,
    inputFocus: true,
    bodyLock: true,
    downloadLink: true,
    shareLink: true,
    copyLink: true,
    videoAutoplay: true,
    videoRatio: '16x9',
    smartActions: false,
    buttons: null,
    content: null,
    contentPadding: '',
    contentScroll: false,
    contentAnimateIn: 'comingIn',
    contentAnimateInSpeed: null,
    contentAnimateInDelay: null,
    contentAnimateOut: 'comingOut',
    contentAnimateOutSpeed: 'fastest',
    contentAnimateOutDelay: null,
    closeOnEscape: true,
    closeButton: 'end',
    closeButtonSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" class="neo-modal--close-icon" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M13.854 2.146a.5.5 0 0 1 0 .708l-11 11a.5.5 0 0 1-.708-.708l11-11a.5.5 0 0 1 .708 0Z"/><path fill-rule="evenodd" d="M2.146 2.146a.5.5 0 0 0 0 .708l11 11a.5.5 0 0 0 .708-.708l-11-11a.5.5 0 0 0-.708 0Z"/></svg>',
    closeButtonClasses: '',
    closeButtonAnimateIn: 'fadeIn',
    closeButtonAnimateInSpeed: null,
    closeButtonAnimateInDelay: 'fast',
    closeButtonAnimateOut: false,
    closeButtonAnimateOutSpeed: null,
    closeButtonAnimateOutDelay: null,
    numeration: false,
    numerationPlacement: 'start',
    header: true,
    headerAnimate: true,
    headerInContent: false,
    headerAnimateIn: 'slideInDown',
    headerAnimateInSpeed: null,
    headerAnimateInDelay: null,
    headerAnimateOut: 'slideOutUp',
    headerAnimateOutSpeed: 'fastest',
    headerAnimateOutDelay: null,
    footer: true,
    footerAnimateIn: 'slideInUp',
    footerAnimateInSpeed: null,
    footerAnimateInDelay: null,
    footerAnimateOut: 'slideOutDown',
    footerAnimateOutSpeed: 'fastest',
    footerAnimateOutDelay: null,
    title: '',
    titleCallback: null,
    titleAnimateIn: 'fadeInDown',
    titleAnimateInSpeed: null,
    titleAnimateInDelay: 'fastest',
    titleAnimateOut: false,
    titleAnimateOutSpeed: null,
    titleAnimateOutDelay: null,
    subtitle: '',
    subtitleAnimateIn: 'fadeIn',
    subtitleAnimateInSpeed: null,
    subtitleAnimateInDelay: 'fast',
    subtitleAnimateOut: false,
    subtitleAnimateOutSpeed: null,
    subtitleAnimateOutDelay: null,
    icon: '',
    iconMarkup: '',
    iconClasses: '',
    iconAnimateIn: 'zoomIn',
    iconAnimateInSpeed: 'default',
    iconAnimateInDelay: 'fastest',
    iconAnimateOut: false,
    iconAnimateOutSpeed: null,
    iconAnimateOutDelay: null,
    backdrop: true,
    backdropClasses: null,
    backdropClose: true,
    backdropAnimateIn: 'fadeIn',
    backdropAnimateInSpeed: 'fastest',
    backdropAnimateOut: 'fadeOut',
    backdropAnimateOutSpeed: 'fastest',
    loader: true,
    loaderAnimateIn: 'fadeIn',
    loaderAnimateInSpeed: 'default',
    loaderAnimateOut: 'fadeOut',
    loaderAnimateOutSpeed: 'fastest',
    nextAnimateIn: 'slideInRight',
    nextAnimateInSpeed: null,
    nextAnimateOut: 'slideOutLeft',
    nextAnimateOutSpeed: null,
    prevAnimateIn: 'slideInLeft',
    prevAnimateInSpeed: null,
    prevAnimateOut: 'slideOutRight',
    prevAnimateOutSpeed: null,
    attach: null,
    attachPlacement: 'auto',
    navKeyboard: true,
    navPrevLabel: 'Prev',
    navPrevAnimateIn: 'slideInLeft',
    navPrevAnimateInSpeed: null,
    navPrevAnimateInDelay: null,
    navPrevAnimateOut: 'slideOutLeft',
    navPrevAnimateOutSpeed: 'fastest',
    navPrevAnimateOutDelay: null,
    navNextLabel: 'Next',
    navNextAnimateIn: 'slideInRight',
    navNextAnimateInSpeed: null,
    navNextAnimateInDelay: null,
    navNextAnimateOut: 'slideOutRight',
    navNextAnimateOutSpeed: 'fastest',
    navNextAnimateOutDelay: null,
    bodySelector: '.page-wrapper',
    bodyTransitionScale: false,
    bodyTransitionBlur: false,
    svgOpen: '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor">',
    svgClose: '</svg>',
    svgIconDownload: '<path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/><path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>',
    svgIconShare: '<path fill-rule="evenodd" d="M3.5 6a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5h-2a.5.5 0 0 1 0-1h2A1.5 1.5 0 0 1 14 6.5v8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 14.5v-8A1.5 1.5 0 0 1 3.5 5h2a.5.5 0 0 1 0 1h-2z"/><path fill-rule="evenodd" d="M7.646.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 1.707V10.5a.5.5 0 0 1-1 0V1.707L5.354 3.854a.5.5 0 1 1-.708-.708l3-3z"/>',
    svgIconLink: '<path fill-rule="evenodd" d="M10.854 7.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 9.793l2.646-2.647a.5.5 0 0 1 .708 0z"/><path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z"/><path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3zm-3-1A1.5 1.5 0 0 0 5 1.5v1A1.5 1.5 0 0 0 6.5 4h3A1.5 1.5 0 0 0 11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3z"/>',
    onSettings: null,
    onBeforeOpen: null,
    onOpen: null,
    onAfterOpen: null,
    onBeforeClose: null,
    onClose: null,
    onAfterClose: null,
    onBeforeNext: null,
    onNext: null,
    onAfterNext: null,
    onBeforePrev: null,
    onPrev: null,
    onAfterPrev: null,
    onContentLoaded: null,
  }, this.colorDefaults, this.styleDefaults) as neoModal.NeoModalOptions;
  protected eventMap:Map<string, Function> = new Map([
    ['onSettings', ():ISignal<NeoModal, any> => {
      return this.eventSettings.expose();
    }],
    ['onContentLoaded', ():ISignal<NeoModal, any> =>{
      return this.eventContentLoaded.expose();
    }],
    ['onBeforeOpen', ():ISignal<NeoModal, any> => {
      return this.eventBeforeOpen.expose();
    }],
    ['onOpen', ():ISignal<NeoModal, any> => {
      return this.eventOpen.expose();
    }],
    ['onAfterOpen', ():ISignal<NeoModal, any> => {
      return this.eventAfterOpen.expose();
    }],
    ['onBeforeClose', ():ISignal<NeoModal, any> => {
      return this.eventBeforeClose.expose();
    }],
    ['onClose', ():ISignal<NeoModal, any> => {
      return this.eventClose.expose();
    }],
    ['onAfterClose', ():ISignal<NeoModal, any> => {
      return this.eventAfterClose.expose();
    }],
    ['onBeforeNext', ():ISignal<NeoModal, any> => {
      return this.eventBeforeNext.expose();
    }],
    ['onNext', ():ISignal<NeoModal, any> => {
      return this.eventNext.expose();
    }],
    ['onAfterNext', ():ISignal<NeoModal, any> => {
      return this.eventAfterNext.expose();
    }],
    ['onBeforePrev', ():ISignal<NeoModal, any> => {
      return this.eventBeforePrev.expose();
    }],
    ['onPrev', ():ISignal<NeoModal, any> => {
      return this.eventPrev.expose();
    }],
    ['onAfterPrev', ():ISignal<NeoModal, any> => {
      return this.eventAfterPrev.expose();
    }],
  ]);
  // Options that support declaration via [data-neo-modal-*].
  protected optionsAsAttributes:Array<string> = [
    'appendTo',
    'appendToClosest',
    'wrapperClasses',
    'modalClasses',
    'colorScheme',
    'colorSchemeInherit',
    'width',
    'height',
    'zIndex',
    'displaceTop',
    'displaceRight',
    'displaceBottom',
    'displaceLeft',
    'image',
    'video',
    'iframe',
    'group',
    'smartActions',
    'numeration',
    'fit',
    'nest',
    'drag',
    'inputFocus',
    'bodyLock',
    'backdrop',
    'header',
    'headerInContent',
    'headerAnimateIn',
    'headerAnimateInSpeed',
    'headerAnimateInDelay',
    'headerAnimateOut',
    'headerAnimateOutSpeed',
    'headerAnimateOutDelay',
    'footer',
    'downloadLink',
    'shareLink',
    'copyLink',
    'closeButton',
    'contentScroll',
    'contentPadding',
    'title',
    'subtitle',
    'icon',
    'iconMarkup',
    'placement',
    'attach',
    'attachPlacement',
    'bodyTransitionScale',
    'bodyTransitionBlur',
    'contentAnimateIn',
    'contentAnimateInSpeed',
    'contentAnimateInDelay',
    'contentAnimateOut',
    'contentAnimateOutSpeed',
    'contentAnimateOutDelay',
  ];
  protected optionsAsMerge:Array<string> = [
    'title',
    'subtitle',
    'icon',
    'iconMarkup',
    'image',
    'video',
    'iframe',
    'content',
    'trigger',
  ];
  protected loader:HTMLElement|null = null;
  protected loading:boolean = false;
  // Increments per content build, so a build that resolves late can tell it
  // has been superseded. @see buildContent()
  protected contentBuildId:number = 0;
  protected trigger:HTMLElement|null = null;
  protected wrapper:HTMLElement|null = null;
  protected modal:neoModal.NeoModalElement|null = null;
  protected backdrop:HTMLElement|null = null;
  protected groupTriggers:NodeListOf<HTMLElement>|null = null;
  protected parentsFixedSticky:HTMLElement[]|null = null;
  protected container:HTMLElement|null = null;
  protected content:HTMLElement|null = null;
  protected contentBlock:HTMLElement|null = null;
  protected contentWrapper:HTMLElement|null = null;
  protected contentInner:HTMLElement|null = null;
  // Content borrowed from the page, held as the node and the marker standing
  // in for it, so it can always be handed back to exactly where it came from.
  protected adoptedContent:{node:HTMLElement, placeholder:HTMLElement}|null = null;
  protected header:HTMLElement|null = null;
  protected headerStartOut:HTMLElement|null = null;
  protected headerEndOut:HTMLElement|null = null;
  protected footer:HTMLElement|null = null;
  protected footerContent:HTMLElement|null = null;
  protected title:HTMLElement|null = null;
  protected subtitle:HTMLElement|null = null;
  protected icon:HTMLElement|null = null;
  protected closeButton:HTMLElement|null = null;
  protected next:HTMLElement|null = null;
  protected prev:HTMLElement|null = null;
  protected shareUrl:string = '';
  protected downloadUrl:string = '';
  protected copyUrl:string = '';
  protected depth:number = 0;
  protected isOpen:boolean = false;
  protected isBuilt:boolean = false;
  protected canZoom:boolean = false;
  protected canClickContent:boolean = true;
  protected throttle:ReturnType<typeof setTimeout>|null = null;
  // The bound listeners attached to document.body on open. addEventListener()
  // stores the function object it was handed, so removeEventListener() has to
  // be given that same object -- passing the unbound method never matches and
  // silently leaves the listener attached for the life of the page.
  protected boundKeyboardDown:((event:KeyboardEvent) => void)|null = null;
  protected boundKeyboardUp:(() => void)|null = null;
  protected boundFocusWatch:(() => void)|null = null;
  protected bodyTransitionEnd:((event:Event) => void)|null = null;
  protected boundResize:(() => void)|null = null;
  protected resizeFrame:number|null = null;
  protected popper:Popper.instance|null = null;
  private eventSettings = new Signal<NeoModal, neoModal.NeoModalOptions>();
  private eventBeforeOpen = new Signal<NeoModal, void>();
  private eventOpen = new Signal<NeoModal, void>();
  private eventAfterOpen = new Signal<NeoModal, void>();
  private eventBeforeClose = new Signal<NeoModal, void>();
  private eventClose = new Signal<NeoModal, void>();
  private eventAfterClose = new Signal<NeoModal, void>();
  private eventBeforeNext = new Signal<NeoModal, void>();
  private eventNext = new Signal<NeoModal, void>();
  private eventAfterNext = new Signal<NeoModal, void>();
  private eventBeforePrev = new Signal<NeoModal, void>();
  private eventPrev = new Signal<NeoModal, void>();
  private eventAfterPrev = new Signal<NeoModal, void>();
  private eventContentLoaded = new Signal<NeoModal, void>();
  private observer:MutationObserver|null = null;

  /**
   * Construct.
   */
  constructor(options:neoModal.NeoModalOptions) {
    // Colors and styles can always be set via [data-neo-modal-*].
    for (let key in {...NeoModal.colorDefaults, ...NeoModal.styleDefaults}) {
      this.optionsAsAttributes.push(key);
    }

    this.options = this.buildOptions(options);
    if (this.options.trigger instanceof HTMLElement) {
      this.options.trigger.neoModalOptions = this.options;
    }

    this.buildTrigger();
  }

  public static setDefaultOptions(options:any):void {
    this.defaults = Object.assign({}, this.defaults, options);
  }

  public static getTop():NeoModal|null {
    // Taken from the open stack rather than `.neo-modal:last-child`, which
    // also matched a modal already animating out, and which depended on the
    // modal happening to be the last child of the wrapper it shares with the
    // backdrop.
    const modals = NeoModal.openModals();
    const modal = modals[modals.length - 1] as neoModal.NeoModalElement;
    if (modal && modal.neoModal) {
      return modal.neoModal as unknown as NeoModal;
    }
    return null;
  }

  public static closeTop():void {
    const neoModal = this.getTop();
    if (neoModal) {
      neoModal.close();
    }
  }

  /**
   * Get an event by name.
   */
  public event(eventName:string):any|null {
    if (this.eventMap.has(eventName)) {
      const method = this.eventMap.get(eventName);
      if (method) {
        return method();
      }
    }
    return null;
  }

  protected buildOptions(options:neoModal.NeoModalOptions):neoModal.NeoModalOptions {
    options = Object.assign({}, NeoModal.defaults, options);
    const opts:any = {};
    // Get options from trigger data attributes.
    if (options.trigger instanceof HTMLElement) {
      const trigger = options.trigger;
      this.optionsAsAttributes.forEach((attribute) => {
        const property = 'data-neo-modal-' + attribute;
        if (trigger.hasAttribute(property)) {
          let value:any = trigger.getAttribute(property);
          if (typeof value === 'string') {
            if (value === 'true') {
              value = true;
            }
            if (value === 'false') {
              value = false;
            }
          }
          opts[attribute] = value;
        }
      });
    }
    const builtOptions = Object.assign({}, options, opts);

    // Listen for events passed in as options.
    this.eventMap.forEach((method, event) => {
      if (typeof builtOptions[event as keyof neoModal.NeoModalOptions] === 'function') {
        const expose = method();
        expose.on(builtOptions[event as keyof neoModal.NeoModalOptions] as (modal:NeoModal, data?:any) => void);
      }
    });

    this.eventSettings.trigger(this, builtOptions);
    return builtOptions;
  }

  public getOption(key:string):any {
    if (this.options && typeof this.options[key as keyof neoModal.NeoModalOptions] !== 'undefined') {
      return this.options[key as keyof neoModal.NeoModalOptions];
    }
    return null;
  }

  protected mergeOptions(options:neoModal.NeoModalOptions):neoModal.NeoModalOptions {
    const opts:any = {};
    this.optionsAsMerge.forEach((key) => {
      if (typeof this.options[key as keyof neoModal.NeoModalOptions] !== 'undefined' && typeof options[key as keyof neoModal.NeoModalOptions] !== 'undefined') {
        opts[key] = options[key as keyof neoModal.NeoModalOptions];
      }
    });
    return Object.assign({}, this.options, opts);
  }

  /**
   * Wires the trigger element to toggle this modal when clicked.
   *
   * Only the DECLARATIVE path wants this. There, one instance is constructed
   * per `.use-neo-modal` element and never opened by hand, so the binding IS
   * the modal's reason to exist.
   *
   * An imperative `Drupal.neoModal.open()` is the opposite: it constructs an
   * instance per call and opens it immediately, usually from inside the
   * trigger's own click handler. Binding there leaves a live toggle behind on
   * every call, so the second click opens two modals, the third opens three,
   * and the user has to dismiss a stack of them. That is why `open()` passes
   * `triggerBind: false` — `trigger` still does its other jobs there (focus
   * restore, the `content()` argument, `data-neo-modal-*` options, group
   * navigation, `appendToClosest`), it just does not own the click.
   */
  protected buildTrigger():void {
    if (this.options.triggerBind && this.options.trigger instanceof HTMLElement) {
      const trigger = this.options.trigger;
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        this.toggle();
      });
    }
  }

  /**
   * Build.
   */
  protected build():Promise<void> {
    return new Promise((resolve) => {
      if (this.isBuilt) {
        resolve();
      }
      else {
        if (this.wrapper) {
          this.isBuilt = true;
          this.resetBuildParts();
          this.modal = document.createElement('div') as unknown as neoModal.NeoModalElement;
          this.modal.setAttribute('id', 'neo-modal-' + Math.random().toString(36).slice(2, 11));
          this.modal.classList.add('neo-modal');
          if (this.options.modalClasses) {
            this.options.modalClasses.split(' ').forEach((className) => {
              this.modal?.classList.add(className);
            });
          }
          if (this.options.colorScheme) {
            this.modal?.classList.add(this.options.colorScheme);
          }
          this.modal.neoModal = this;
          // this.modal.setAttribute('neoModal', 'hi');
          this.modal.setAttribute('role', 'dialog');
          this.modal.setAttribute('aria-modal', 'true');
          this.modal.style.setProperty('visibility', 'hidden');
          this.modal.style.setProperty('pointer-events', 'none');
          this.wrapper.appendChild(this.modal);

          const container = this.buildContainer();
          this.modal.appendChild(container);

          this.buildContent(container).then(() => {
            if (this.modal) {
              this.buildNavigation(this.modal);
            }
            this.buildModal();
            this.attachModal();
            resolve();
          });
        }
        else {
          // Something happened. We don't have a wrapper?
          resolve();
        }
      }
    });
  }

  /**
   * Rebuild modal with new options.
   */
  protected rebuild(newOptions:neoModal.NeoModalOptions):Promise<void> {
    return new Promise((resolve) => {
      if (this.modal && this.container) {
        this.container.style.setProperty('visibility', 'hidden');
        // Hand back any page DOM the outgoing item borrowed before its
        // container is torn down, or the node is destroyed with it.
        this.restoreContentToPlaceholder();
        this.resetBuildParts();
        // Reset values that may be altered in the content.
        this.canClickContent = true;
        this.canZoom = false;
        this.currentZoom = 1;
        this.shareUrl = '';
        this.copyUrl = '';
        this.downloadUrl = '';
        this.options = this.mergeOptions(newOptions);
        this.buildContent(this.container).then(() => {
          this.buildModal();
          this.buildTooltips();
          resolve();
        });
      }
      else {
        // Something went wrong. We don't have a container?
        resolve();
      }
    });
  }

  /**
   * Build modal.
   */
  protected buildModal():void {
    this.buildHeader();
    this.buildFooter();
    this.bindClose();
    this.setAttributes();
    this.size();
  }

  /**
   * Binds the close controls in the modal that are not bound yet.
   *
   * Public because the content can change while the modal is open: the
   * `neoModal` behavior calls this for markup an ajax response puts in it.
   */
  public bindClose() {
    if (this.modal) {
      this.modal.querySelectorAll('[data-neo-modal-close-submit]:not(.neo-modal--processed)').forEach((el) => {
        el.classList.add('neo-modal--processed');
        el.addEventListener('mouseup', _e => {
          if (this.options.nest) {
            NeoModal.closeTop();
          }
          else {
            this.close();
          }
        });
      });
      this.modal.querySelectorAll('[data-neo-modal-close]:not(.neo-modal--processed)').forEach((el) => {
        el.classList.add('neo-modal--processed');
        el.addEventListener('click', e => {
          e.preventDefault();
          if (this.options.nest) {
            NeoModal.closeTop();
          }
          else {
            this.close();
          }
        });
      });
    }
  }

  protected buildTooltips():void {
    if (this.modal) {
      this.modal.querySelectorAll('.neo-modal--tooltip:not(.neo-modal--tooltip-processed)').forEach((el) => {
        el.classList.add('neo-modal--tooltip-processed');
        tippy(el, {touch: false});
      });
    }
  }

  protected attachModal():void {
    if (this.options.attach) {
      const attach = this.options.attach;
      let anchor:HTMLElement|null = null;
      if (attach instanceof HTMLElement) {
        anchor = attach;
      }
      else if (typeof this.options.attach === 'string') {
        anchor = document.querySelector(this.options.attach) as HTMLElement;
      }
      if (anchor && this.content) {
        this.popper = Popper.createPopper(anchor, this.content, {
          placement: this.options.attachPlacement,
        });
      }
    }
  }

  protected setAttributes():void {
    if (this.modal) {
      // Name the dialog for screen readers. Parsed rather than used as is,
      // since a title may hold markup, and an attribute is plain text.
      const name = this.options.title
        ? new DOMParser().parseFromString(this.options.title, 'text/html').body.textContent?.trim()
        : '';
      if (name) {
        this.modal.setAttribute('aria-label', name);
      }
      else {
        this.modal.removeAttribute('aria-label');
      }
      if (this.options.contentScroll) {
        this.modal.classList.add('neo-modal--content-scroll');
      }
      else {
        this.modal.classList.add('neo-modal--global-scroll');
      }
      for (let key in {...NeoModal.colorDefaults, ...NeoModal.styleDefaults}) {
        if (this.options[key as keyof neoModal.NeoModalOptions]) {
          const value = this.options[key as keyof neoModal.NeoModalOptions] as string;
          const dashed = key.replace(/[A-Z]/g, m => "-" + m.toLowerCase()).replace('color-bg', 'bg');
          this.modal.style.setProperty('--modal-' + dashed, value);
        }
      }
      if (this.header) {
        this.modal.classList.add('neo-modal--header-' + (this.options.headerInContent ? 'content' : 'global'));
        this.modal.style.setProperty('--modal-padding-t', this.getAbsoluteHeight(this.header) + 'px');
      }
      if (this.options.contentPadding) {
        if (typeof this.options.contentPadding === 'string') {
          const isNum = /^\d+$/.test(this.options.contentPadding);
          if (isNum) {
            this.options.contentPadding += 'px';
          }
          this.modal.style.setProperty('--modal-content-padding', this.options.contentPadding);
        }
        else if (typeof this.options.contentPadding === 'number') {
          this.modal.style.setProperty('--modal-content-padding', this.options.contentPadding + 'px');
        }
      }
      if (this.content) {
        if (this.options.attach) {
          this.modal.classList.add('neo-modal--attach');
        }
        if (this.options.fit) {
          this.modal.classList.add('neo-modal--fit');
        }
        this.canClickContent ? this.modal.classList.remove('neo-modal--no-click') : this.modal.classList.add('neo-modal--no-click');
        if (this.options.width) {
          if (['auto', 'full'].includes(this.options.width as string)) {
            this.modal.classList.add('neo-modal--width-' + this.options.width);
          }
          else {
            let width = this.options.width;
            if (typeof this.options.width === 'string') {
              let isnum = /^\d+$/.test(this.options.width);
              if (isnum) {
                width += 'px';
              }
            }
            else if (typeof this.options.width === 'number') {
              width += 'px';
            }
            if (this.options.fit) {
              this.content.style.maxWidth = width + '';
            }
            else {
              this.content.style.width = width + '';
            }
          }
        }
        if (this.options.height) {
          if (['auto', 'full'].includes(this.options.height as string)) {
            this.modal.classList.add('neo-modal--height-' + this.options.height);
          }
          else {
            let height = this.options.height;
            if (typeof this.options.height === 'string') {
              let isnum = /^\d+$/.test(this.options.height);
              if (isnum) {
                height += 'px';
              }
            }
            else {
              height += 'px';
            }
            if (this.options.fit) {
              this.content.style.maxHeight = height + '';
            }
            else {
              this.content.style.minHeight = height + '';
            }
          }
        }
      }
    }
  }

  public size():void {
    if (this.container && this.modal) {
      const rect = this.modal.getBoundingClientRect();
      this.modal.style.setProperty('--modal-t', rect.top + 'px');
      this.modal.style.setProperty('--modal-r', window.innerWidth - rect.right + 'px');
      this.modal.style.setProperty('--modal-b', window.innerHeight - rect.bottom + 'px');
      this.modal.style.setProperty('--modal-l', rect.left + 'px');

      if (this.options.placement && !this.options.attach) {
        // We remove placement so scroll can be properly calculated.
        this.modal.classList.remove('neo-modal--placement-' + this.options.placement);
      }
      if (!this.options.fit && this.container.scrollHeight > this.container.clientHeight) {
        this.modal.classList.remove('neo-modal--no-scroll');
        this.modal.classList.add('neo-modal--scroll');
      }
      else {
        this.modal.classList.remove('neo-modal--scroll');
        this.modal.classList.add('neo-modal--no-scroll');
      }
      if (this.options.placement && !this.options.attach) {
        // Add placement after scroll calculation.
        this.modal.classList.add('neo-modal--placement-' + this.options.placement);
      }
      if (this.content) {
        if (this.contentWrapper) {
          const rectContent = this.contentWrapper.getBoundingClientRect();
          this.modal.style.setProperty('--modal-content-t', rectContent.top + 'px');
          this.modal.style.setProperty('--modal-content-r', rect.right - rectContent.right + 'px');
          this.modal.style.setProperty('--modal-content-b', rect.bottom - rectContent.bottom + 'px');
          this.modal.style.setProperty('--modal-content-l', rectContent.left + 'px');
        }
        let offsetWidth = this.content.clientWidth;
        if (this.headerStartOut && this.headerEndOut) {
          offsetWidth += this.headerStartOut.clientWidth + this.headerEndOut.clientWidth;
        }
        else if (this.headerStartOut) {
          // We double it because the modal is centered.
          offsetWidth += this.headerStartOut.clientWidth * 2;
        }
        else if (this.headerEndOut) {
          // We double it because the modal is centered.
          offsetWidth += this.headerEndOut.clientWidth * 2;
        }
        if (this.container.clientWidth <= offsetWidth) {
          if (!this.modal.classList.contains('neo-modal--flush')) {
            this.modal.classList.add('neo-modal--flush');
          }
        }
        else if (this.modal.classList.contains('neo-modal--flush')) {
          this.modal.classList.remove('neo-modal--flush');
        }
      }
    }
  }

  // protected watch():void {
  //   this.size();
  // }

  protected onKeyboardDown(event:KeyboardEvent):void {
    if (this.options.fit && !this.focused) {
      this.focusWatch();
    }
    if (this.options.closeOnEscape === true && event.key === 'Escape') {
      // We may have multiple modals open. Only close the top level. Asking
      // getTop() rather than comparing against `.neo-modal:last-child` also
      // means a closed instance can no longer match: that comparison was
      // null === null once remove() had nulled this.modal, so every dead
      // instance still listening re-ran close() on every Escape.
      if (NeoModal.getTop() === this) {
        this.close();
      }
    }
    if (!this.throttle) {
      if (event.key === 'ArrowRight') {
        this.navigate('next');
      }
      if (event.key === 'ArrowLeft') {
        this.navigate('prev');
      }
      this.throttle = setTimeout(() => {
        this.throttle = null;
      }, 100);
    }
  }

  protected onKeyboardUp():void {
    if (this.throttle) {
      clearTimeout(this.throttle);
      this.throttle = null;
    }
  }

  protected focused:boolean = false;
  protected focusing:boolean = false;
  protected focusTimeout:ReturnType<typeof setTimeout>|null = null;
  protected focusWatch():void {
    if (this.focused) {
      this.focusOut();
    }
    clearTimeout(this.focusTimeout as ReturnType<typeof setTimeout>);
    this.focusTimeout = setTimeout(() => {
      this.focusIn();
    }, 3000);
  }

  protected focusIn():void {
    if (this.focusing) {
      return;
    }
    if (this.modal) {
      this.modal.classList.add('neo-modal--focus');
    }
    this.focusing = true;
    let callback:Function|null = () => {
      this.focusing = false;
    };
    if (this.header) {
      if (!this.options.headerInContent) {
        this.animateOut(this.header, 'header', callback, 'default');
        callback = null;
      }
    }
    if (this.prev) {
      this.animateOut(this.prev, 'navPrev', callback, 'default');
      callback = null;
    }
    if (this.next) {
      this.animateOut(this.next, 'navNext', callback, 'default');
      callback = null;
    }
    if (this.footer) {
      this.animateOut(this.footer, 'footer', callback, 'default');
      callback = null;
    }
    // Nothing was animated, so nothing is going to report back. Settling here
    // instead of waiting for a callback that will never come: a modal with no
    // chrome to hide -- headerInContent and no nav or footer, which is what an
    // AJAX dialog is -- otherwise stayed `focusing` for good, and focusOut()
    // returns early while that is set. It kept `neo-modal--focus`, and on an
    // iframe modal that class is pointer-events: none.
    if (callback) {
      callback();
    }
    this.focused = true;
  }

  protected focusOut():void {
    if (this.focusing) {
      return;
    }
    if (this.modal) {
      this.modal.classList.remove('neo-modal--focus');
    }
    if (this.header) {
      if (!this.options.headerInContent) {
        this.animateIn(this.header, 'header');
      }
    }
    if (this.prev) {
      this.animateIn(this.prev, 'navPrev');
    }
    if (this.next) {
      this.animateIn(this.next, 'navNext');
    }
    if (this.footer) {
      this.animateIn(this.footer, 'footer');
    }
    this.focused = false;
  }

  protected currentZoom:number = 1;
  protected minZoom:number = 1;
  protected maxZoom:number = 3;
  protected stepSize:number = 1;
  protected zooming:boolean = false;
  protected zoom(direction:number):void {
    if (this.contentInner) {
      if (this.zooming === true) {
        return;
      }
      this.zooming = true;
      setTimeout(() => {
        this.zooming = false;
      }, 500);
      let newZoom = this.currentZoom + direction * this.stepSize;
      // Limit the zoom level to the minimum and maximum
      // values
      if (newZoom < this.minZoom || newZoom > this.maxZoom) {
          return;
      }
      const prefix = 'neo-modal--zoom-';
      const pattern = '(' + prefix + '(\\s|(-)?(\\w*)(\\s)?)).*?';
      const regEx = new RegExp(pattern, 'g');
      this.contentInner.className = this.contentInner.className.replace(regEx, '');
      this.contentInner.classList.add('neo-modal--zoom-' + this.currentZoom + 'to' + newZoom);
      this.currentZoom = newZoom;
    }
  }

  protected getGroupTriggers():NodeListOf<HTMLElement>|null {
    if (this.options.group) {
      if (!this.groupTriggers) {
        this.groupTriggers = document.querySelectorAll<HTMLElement>('[data-neo-modal-group="' + this.options.group + '"]');
      }
    }
    return this.groupTriggers;
  }

  protected getToTrigger(direction:neoModal.Direction):neoModal.NeoModalTriggerElement|null {
    const triggers = this.getGroupTriggers();
    if (triggers && triggers.length > 1) {
      let to:HTMLElement|null = null;
      triggers.forEach((trigger, index) => {
        if (trigger === this.options.trigger) {
          if (direction === 'next') {
            if (index < triggers.length - 1) {
              to = triggers[index + 1];
            }
            else {
              to = triggers[0];
            }
          }
          if (direction === 'prev') {
            if (index > 0) {
              to = triggers[index - 1];
            }
            else {
              to = triggers[triggers.length - 1];
            }
          }
        }
      });
      return to;
    }
    return null;
  }

  protected navigate(direction:neoModal.Direction):void {
    const triggers = this.getGroupTriggers();
    if (this.contentBlock && triggers && triggers.length > 1) {
      const to = this.getToTrigger(direction);
      if (to) {
        this.showLoader();
        if (direction === 'prev') {
          this.eventBeforePrev.trigger(this);
        }
        if (direction === 'next') {
          this.eventBeforeNext.trigger(this);
        }
        if (!this.focused && this.header && !this.options.headerInContent) {
          this.animateOut(this.header, 'header', null, 'default');
        }
        if (!this.focused && this.footer) {
          this.animateOut(this.footer, 'footer', null, 'default');
        }
        this.animateOut(this.contentBlock, direction, () => {
          if (direction === 'prev') {
            this.eventPrev.trigger(this);
          }
          if (direction === 'next') {
            this.eventNext.trigger(this);
          }
          this.rebuild(to.neoModalOptions).then(() => {
            if (this.contentBlock) {
              if (direction === 'prev') {
                this.eventAfterPrev.trigger(this);
              }
              if (direction === 'next') {
                this.eventAfterNext.trigger(this);
              }
              if (this.header && !this.options.headerInContent) {
                this.focused ? this.header.style.display = 'none' : this.animateIn(this.header, 'header');
              }
              if (this.footer) {
                this.focused ? this.footer.style.display = 'none' : this.animateIn(this.footer, 'footer');
              }
              this.modal?.style.setProperty('visibility', '');
              this.container?.style.setProperty('visibility', '');
              this.animateIn(this.contentBlock, direction);
              if (direction === 'prev') {
                this.eventPrev.trigger(this);
              }
              if (direction === 'next') {
                this.eventNext.trigger(this);
              }
            }
          });
        });
      }
    }
  }

  /**
   * The modals currently on screen, oldest first.
   *
   * A modal that is closing is still in the DOM until its out-animation
   * finishes, but it is no longer part of the stack: it must not be counted
   * when working out nesting depth, and it must not keep body-level effects
   * alive. Every site that reasons about the stack goes through here so those
   * sites cannot disagree with each other.
   */
  protected static openModals():NodeListOf<HTMLElement> {
    return document.querySelectorAll<HTMLElement>('.neo-modal:not(.neo-modal--closing)');
  }

  /**
   * Stamp each modal with how far it sits below the top of the stack.
   *
   * The top modal carries no `data-neo-modal--depth`; the one under it carries
   * `1`, and so on -- the attribute the stylesheet reads to shrink and fade a
   * modal that something is stacked on top of.
   *
   * Derived from the live stack rather than from an offset the caller supplies,
   * because openModals() drops a modal the moment it starts closing: open()
   * counted itself and close() did not, so the two callers needed different
   * arithmetic to mean the same thing, and the closing one was left with the
   * arithmetic for the other. That put the modal underneath a nested one at
   * depth 1 forever -- half-faded, scaled down and unusable -- once the modal
   * above it went away.
   */
  protected static restack():void {
    const modals = NeoModal.openModals();
    for (let i = 0; i < modals.length; i++) {
      const depth = modals.length - (i + 1);
      depth === 0
        ? modals[i].removeAttribute('data-neo-modal--depth')
        : modals[i].setAttribute('data-neo-modal--depth', depth + '');
    }
  }

  /**
   * Whether the document-level Tab listener is installed. Once per page: it
   * acts only while a modal is open, so it is never removed.
   */
  protected static trapping:boolean = false;

  /**
   * Keep Tab inside the top modal.
   *
   * Each modal declares itself `aria-modal`, but that only tells assistive
   * technology to ignore the rest of the page; it does not stop the keyboard.
   * Tab walked straight out of an open modal into the page, and out of a
   * nested one into the faded modal underneath.
   *
   * A trap rather than `inert` on everything else: libraries render the
   * popups of fields inside the modal straight into <body> (CKEditor 5's
   * balloons in `.ck-body-wrapper`, autocomplete menus, tooltips, select
   * dropdowns, a core dialog opened from the modal), and `inert` blocks
   * clicks as well as focus, so those popups stopped working. The trap only
   * changes where Tab goes at the modal's edges:
   * - Tab past the last tabbable element of the top modal goes to its first,
   *   Shift+Tab before the first to its last;
   * - Tab with nothing focused (the modal had nothing to focus on open) goes
   *   into the modal;
   * - focus anywhere else (one of those popups) is left alone, so its own
   *   Tab order works.
   *
   * Only for a modal with a backdrop: without one the page is visibly still
   * there to use. A Tab some other handler already took (a table cell in an
   * editor) is left to it.
   */
  protected static trapFocus(event:KeyboardEvent):void {
    if (event.key !== 'Tab' || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    const top = NeoModal.getTop();
    const modal = top?.modal;
    if (!top || !modal || !top.options.backdrop) {
      return;
    }
    const active = document.activeElement;
    const atDocument = !active || active === document.body || active === document.documentElement;
    if (!atDocument && !modal.contains(active)) {
      return;
    }
    const tabbable = NeoModal.tabbables(modal);
    if (!tabbable.length) {
      event.preventDefault();
      return;
    }
    const first = tabbable[0];
    const last = tabbable[tabbable.length - 1];
    let target:HTMLElement|null = null;
    if (atDocument || !active) {
      target = event.shiftKey ? last : first;
    }
    else if (event.shiftKey) {
      const before = tabbable.some((element) => element !== active
        && !element.contains(active)
        && (active.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_PRECEDING));
      target = before ? null : last;
    }
    else {
      const after = tabbable.some((element) => element !== active
        && (active.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING));
      target = after ? null : first;
    }
    if (target) {
      event.preventDefault();
      target.focus();
    }
  }

  /**
   * The elements in a modal that Tab reaches, in document order.
   */
  protected static tabbables(root:HTMLElement):HTMLElement[] {
    const selector = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, iframe, '
      + 'audio[controls], video[controls], summary, [contenteditable]:not([contenteditable="false"]), [tabindex]';
    return Array.from(root.querySelectorAll<HTMLElement>(selector)).filter((element) => element.tabIndex >= 0
      && !(element as HTMLButtonElement).disabled
      && !element.closest('[inert]')
      && element.getClientRects().length > 0
      && window.getComputedStyle(element).visibility !== 'hidden');
  }

  protected remove():void {
    if (this.modal) {
      this.modal.remove();
      this.modal = null;
      this.isBuilt = false;
    }
    this.resetBuildParts();
  }

  /**
   * Forget the elements that belong to one build of this modal.
   *
   * These are recreated by every build, but only some builders cleared their
   * own field first -- so a rebuild (gallery navigation) could append the
   * previous item's close button or title into the new header, and after a
   * close the stale references were still animated and still counted by
   * size(). Clearing them in one place means adding a part cannot introduce a
   * forgotten reset.
   *
   * Deliberately NOT reset here: wrapper, backdrop, container, modal and
   * popper belong to an open rather than a build; groupTriggers is cached
   * across builds on purpose; adoptedContent tracks page DOM this modal
   * borrowed and is released by restoreContentToPlaceholder().
   */
  protected resetBuildParts():void {
    this.header = null;
    this.headerStartOut = null;
    this.headerEndOut = null;
    this.footer = null;
    this.footerContent = null;
    this.content = null;
    this.contentBlock = null;
    this.contentWrapper = null;
    this.contentInner = null;
    this.title = null;
    this.subtitle = null;
    this.icon = null;
    this.closeButton = null;
    this.prev = null;
    this.next = null;
  }

  /**
   * Build the global stack.
   *
   * This may be called multiple times, but will only build the stack once.
   */
  protected buildStack():void {
    this.buildWrapper();
    const backdropInsert = this.buildBackdrop();
    if (this.wrapper) {
      this.wrapper.className = 'neo-modals';
      this.wrapper.removeAttribute('style');
      if (this.options.wrapperClasses) {
        this.options.wrapperClasses.split(' ').forEach((className) => {
          this.wrapper?.classList.add(className);
        });
      }
      ['top', 'right', 'bottom', 'left'].forEach((direction) => {
        const key = 'displace' + direction.charAt(0).toUpperCase() + direction.slice(1) as keyof neoModal.NeoModalOptions;
        if (this.wrapper && typeof this.options[key] === 'string') {
          this.wrapper.style.setProperty('--modal-displace-' + direction, this.options[key] as string);
        }
      });
      if (this.options.zIndex) {
        this.wrapper.style.setProperty('--modal-z-index', this.options.zIndex + '');
      }
      if (this.options.backdropColorBg) {
        this.wrapper.style.setProperty('--modal-backdrop-bg', this.options.backdropColorBg);
      }
      if (this.options.colorScheme) {
        this.wrapper.classList.add(this.options.colorScheme);
      }
    }
    if (this.backdrop) {
      this.backdrop.className = 'neo-modal--backdrop';
      this.backdrop.removeAttribute('style');
      if (this.options.backdropClasses) {
        this.options.backdropClasses.split(' ').forEach((className) => {
          this.backdrop?.classList.add(className);
        });
      }
    }
    if (backdropInsert) {
      if (this.wrapper && this.backdrop) {
        this.wrapper.appendChild(this.backdrop);
        // A stack built for a modal that asked for no backdrop still needs
        // the element (a later modal may want it) but must not show it. It
        // used to fade in regardless, so `backdrop: false` only took effect
        // when another modal had built the stack first.
        if (this.options.backdrop) {
          this.backdrop.style.setProperty('visibility', '');
          this.animateIn(this.backdrop, 'backdrop');
        }
        else {
          this.backdrop.style.display = 'none';
        }
      }
    }
    else if (this.backdrop) {
      const visibility = window.getComputedStyle(this.backdrop).display !== 'none';
      if (this.options.backdrop && !visibility) {
        this.animateIn(this.backdrop, 'backdrop');
      }
      else if (!this.options.backdrop && visibility) {
        this.animateOut(this.backdrop, 'backdrop');
      }
    }
  }

  protected buildWrapper():HTMLElement {
    if (!this.wrapper) {
      this.wrapper = document.querySelector('.neo-modals') as HTMLElement;
      if (!this.wrapper) {
        this.wrapper = document.createElement('div');
        this.globalInit();
        let appendTo = document.body;
        if (this.options.appendToClosest && this.options.trigger) {
          appendTo = this.options.trigger.closest(this.options.appendToClosest) as HTMLElement;
        }
        else if (this.options.appendTo) {
          if (typeof this.options.appendTo === 'string') {
            appendTo = document.querySelector(this.options.appendTo) as HTMLElement;
          }
          else {
            appendTo = this.options.appendTo as HTMLElement;
          }
        }
        appendTo.appendChild(this.wrapper);
      }
    }
    return this.wrapper;
  }

  protected removeWrapper():void {
    if (this.wrapper && this.wrapper.querySelectorAll('.neo-modal').length === 0) {
      this.wrapper.remove();
      this.wrapper = null;
      this.globalDestroy();
    }
  }

  protected buildBackdrop():boolean {
    let insert = false;
    this.backdrop = document.querySelector('.neo-modal--backdrop') as HTMLElement;
    if (!this.backdrop) {
      insert = true;
      this.backdrop = document.createElement('div');
      this.backdrop.className = 'neo-modal--backdrop';
    }
    return insert;
  }

  protected buildContainer():HTMLElement {
    if (this.container) {
      this.container.remove();
    }
    this.container = document.createElement('div');
    this.container.classList.add('neo-modal--container');
    this.container.addEventListener('click', event => {
      const target = event.target as HTMLElement;
      if (this.options.backdropClose && target.classList.contains('neo-modal--container')) {
        this.close();
      }
    });
    return this.container;
  }

  protected buildNavigation(element:HTMLElement) {
    if (this.options.group) {
      const triggers = this.getGroupTriggers();
      if (triggers && triggers.length > 1) {
        this.prev = document.createElement('div');
        this.prev.classList.add('neo-modal--nav');
        this.prev.classList.add('neo-modal--prev');
        this.prev.innerHTML = `<a class="neo-modal--tooltip" data-tippy-theme="modal" data-tippy-content="Prev" data-tippy-placement="right" data-tippy-delay="[500, 0]"><span>${this.options.navPrevLabel}</span></a>`;
        this.prev.querySelector('a')?.addEventListener('click', event => {
          event.preventDefault();
          this.navigate('prev');
        });
        element.appendChild(this.prev);

        this.next = document.createElement('div');
        this.next.classList.add('neo-modal--nav');
        this.next.classList.add('neo-modal--next');
        this.next.innerHTML = `<a class="neo-modal--tooltip" data-tippy-theme="modal" data-tippy-content="Next" data-tippy-placement="left" data-tippy-delay="[500, 0]"><span>${this.options.navNextLabel}</span></a>`;
        this.next.querySelector('a')?.addEventListener('click', event => {
          event.preventDefault();
          this.navigate('next');
        });
        element.appendChild(this.next);

        this.buildDrag();
      }
    }
    return null;
  }

  protected buildDrag():void {
    if (this.modal) {
      this.modal.classList.add('neo-modal--draggable');
      this.modal.addEventListener('touchstart', this.onDragStart.bind(this), false);
      this.modal.addEventListener('touchend', this.onDragEnd.bind(this), false);
      this.modal.addEventListener('touchmove', this.onDrag.bind(this), false);
      this.modal.addEventListener('mousedown', this.onDragStart.bind(this), false);
      this.modal.addEventListener('mouseup', this.onDragEnd.bind(this), false);
      this.modal.addEventListener('mouseout', this.onDragEnd.bind(this), false);
      this.modal.addEventListener('mousemove', this.onDrag.bind(this), false);
    }
  }

  protected dragStartX:number = 0;
  protected dragStartY:number = 0;
  protected dragEndX:number = 0;
  protected dragEndY:number = 0;
  protected dragThreshold:number = 50;
  protected dragging:boolean = false;
  /**
   * The pointer position for a mouse or touch event.
   *
   * Read from the event's own shape rather than its type. Both handlers used
   * to test `e.type === 'touchmove'`, but onDragStart is bound to touchstart
   * and mousedown -- neither of which is touchmove -- so a touch drag took the
   * mouse branch and read pageX/pageY, which a TouchEvent does not have. Drag
   * to navigate was silently dead on touch.
   */
  protected pointerPosition(e:MouseEvent|TouchEvent):{x:number, y:number} {
    if ('touches' in e && e.touches.length) {
      return { x: e.touches[0].pageX, y: e.touches[0].pageY };
    }
    const mouse = e as MouseEvent;
    return { x: mouse.pageX, y: mouse.pageY };
  }

  protected onDragStart(e:MouseEvent|TouchEvent):void {
    if (this.contentWrapper) {
      this.dragging = true;
      const point = this.pointerPosition(e);
      this.dragStartX = this.dragEndX = point.x;
      this.dragStartY = this.dragEndY = point.y;
    }
  }

  protected onDragEnd():void {
    if (this.dragging) {
      this.dragging = false;
      if (this.contentWrapper) {
        let direction:neoModal.Direction|null = null;
        const diff = this.dragEndX - this.dragStartX;
        if (diff < 0) {
          direction = 'next';
        }
        if (diff > 0) {
          direction = 'prev';
        }
        if (Math.abs(diff) > this.dragThreshold && direction) {
          this.navigate(direction);
        }
        else {
          this.contentWrapper.style.transform = '';
          this.contentWrapper.style.opacity = '';
        }
      }
    }
  }

  protected onDrag(e:MouseEvent|TouchEvent):void {
    if (this.dragging) {
      if (this.contentWrapper) {
        const point = this.pointerPosition(e);
        this.dragEndX = point.x;
        this.dragEndY = point.y;
        const diffX = this.dragEndX - this.dragStartX;
        const diffY = this.dragEndY - this.dragStartY;
        const absDiffX = Math.abs(diffX);
        const absDiffY = Math.abs(diffY);

        if (absDiffX > absDiffY && absDiffX <= 180) {
            const diffopac = Math.min(1, (1 - absDiffX / 180) * 1.5);
            e.preventDefault();
            this.contentWrapper.style.transform = 'translateX(' + diffX + 'px)';
            this.contentWrapper.style.opacity = diffopac + '';
        }
      }
    }
  }

  protected buildContent(element:HTMLElement):Promise<void> {
    return new Promise((resolve) => {
      if (!this.container) {
        // Something went wrong. We dont' have a container?
        resolve();
      }

      if (this.content) {
        this.content.remove();
        this.content = null;
      }

      this.showLoader();

      this.content = document.createElement('div');
      this.content.classList.add('neo-modal--content--container');

      this.contentBlock = document.createElement('div');
      this.contentBlock.classList.add('neo-modal--content-block');
      this.content.appendChild(this.contentBlock);

      element.appendChild(this.content);

      // Content can resolve asynchronously -- an image onload, a video or
      // iframe load -- and nothing cancels a build that has been superseded.
      // Without an identity for "which build is this?", a slow item resolving
      // after the gallery moved on re-ran bindContentEvents() against the new
      // item (so every wheel tick zoomed twice) and hid the new item's loader
      // early; one resolving after close ran attachBehaviors on a detached
      // tree that detachBehaviors had already been through.
      const buildId = ++this.contentBuildId;
      this.buildContentByType(this.contentBlock).then(() => {
        if (buildId !== this.contentBuildId || !this.modal) {
          // Superseded, or the modal closed while this was in flight. The
          // promise still resolves so callers are not left hanging.
          resolve();
          return;
        }
        this.eventContentLoaded.trigger(this);
        this.hideLoader();
        this.bindContentEvents();
        this.buildContentFooter();
        resolve();
      });
    });
  }

  public refreshContent():void {
    if (this.contentBlock) {
      this.contentBlock.querySelector('.neo-modal--content-footer')?.remove();
    }
    this.bindClose();
    this.buildContentFooter();
  }

  protected bindContentEvents():void {
    if (this.contentInner && this.canZoom) {
      this.contentInner.classList.add('neo-modal--zoom');
      this.contentInner.addEventListener('wheel', (e) => {
        e.preventDefault();
        const direction = e.deltaY > 0 ? -1 : 1;
        this.zoom(direction);
      }, false);
      this.contentInner.addEventListener('dblclick', () => {
        const direction = this.currentZoom === 1 ? 1 : -1;
        this.zoom(direction);
      });
    }
  }

  protected buildContentByType(element:HTMLElement):Promise<HTMLElement> {
    return new Promise((resolve) => {
      this.contentWrapper = document.createElement('div');
      this.contentWrapper.classList.add('neo-modal--content-wrapper');

      if (this.options.image) {
        this.contentInner = this.getContentImage(resolve);
      }
      else if (this.options.video) {
        this.contentInner = this.getContentVideo(resolve);
      }
      else if (this.options.iframe) {
        this.contentInner = this.getContentIframe(resolve);
      }
      else {
        this.contentInner = this.getContentDefault(resolve);
      }

      if (this.contentInner) {
        this.contentInner.classList.add('neo-modal--content');
        if (!this.options.colorSchemeInherit) {
          this.contentInner.classList.add('scheme--reset');
        }
        this.contentWrapper.appendChild(this.contentInner);
        element.appendChild(this.contentWrapper);
      }
      else {
        // There was an issue with the content.
        element.appendChild(this.contentWrapper);
      }
    });
  }

  protected getContentDefault(resolve:(content:HTMLElement) => void):HTMLElement {
    let element:HTMLElement = document.createElement('div');
    element.classList.add('neo-modal--content-missing');
    element.innerText = 'Content not found.';
    if (typeof this.options.content === 'function') {
      element = document.createElement('div');
      if (this.options.trigger) {
        const content = this.options.content(this.options.trigger);
        if (content instanceof HTMLElement) {
          const placeholder = document.createElement('template');
          placeholder.classList.add('neo-modal--content-placeholder');
          content.parentNode?.insertBefore(placeholder, content);
          element.appendChild(content);
          // Remember the node itself, not just where it came from. Restoring
          // used to search the modal for `.neo-modal--template` -- a class
          // this file does not own and that a nested trigger's own template
          // can match first -- so content adopted from the page could be put
          // back as the wrong node, or not at all.
          this.adoptedContent = { node: content, placeholder };
        }
        else {
          element.innerHTML = content;
          // Find and execute the script tag if it exists in the incoming content.
          // Indirect eval: the script runs in the global scope, as an inline
          // script on the page would, not inside this method. A direct eval
          // would also stop the minifier renaming anything in this file.
          const script = element.querySelector('script');
          if (script && script.textContent) {
            (0, eval)(script.textContent);
            script.remove(); // Optional: clean up
          }
        }
      }
    }
    else if (typeof this.options.content === 'string') {
      element = document.createElement('div');
      element.innerHTML = this.options.content;
    }
    else {
      this.contentInner = this.options.content as HTMLElement;
    }
    if (element.childElementCount) {
      const child = element.firstElementChild as HTMLElement;
      if (child) {
        switch (child.tagName) {
          case 'IMAGE':
          case 'IMG':
            const image = child as HTMLImageElement;
            image.onload = () => {
              resolve(element);
            }
            this.shareUrl = image.src;
            this.downloadUrl = image.src;
            this.copyUrl = image.src;
            this.canZoom = this.options.fit;
            return element;

          case 'PICTURE':
            const pictureImage = child.querySelector('img');
            if (pictureImage) {
              pictureImage.onload = () => {
                this.shareUrl = pictureImage.currentSrc;
                this.downloadUrl = pictureImage.currentSrc;
                this.copyUrl = pictureImage.currentSrc;
                this.canZoom = this.options.fit;
                resolve(element);
              }
              if (this.options.group) {
                // Fix weird drag.
                pictureImage.addEventListener('dragstart', function(e) {
                  e.preventDefault();
                });
              }
              return element;
            }
            break;
        }
      }
    }
    resolve(element);
    return element;
  }

  protected getContentImage(resolve:(content:HTMLElement) => void):HTMLElement {
    const imageUrl = this.options.image || '';
    const content = document.createElement('div');
    const image = document.createElement('img');
    this.canZoom = this.options.fit;
    image.onload = () => {
      resolve(content);
    };
    if (this.options.group) {
      // Fix weird drag.
      image.addEventListener('dragstart', function(e) {
        e.preventDefault();
      });
    }
    image.src = imageUrl;
    content.appendChild(image);
    this.shareUrl = imageUrl;
    this.downloadUrl = imageUrl;
    this.copyUrl = imageUrl;
    return content;
  }

  protected getContentVideo(resolve:(content:HTMLElement) => void):HTMLElement {
    const content = document.createElement('div');
    if (this.options.video) {
      const videoObj = this.parseVideo(this.options.video);
      if (videoObj) {
        const wrapper = document.createElement('div');
        wrapper.classList.add('neo-modal--video');
        wrapper.classList.add('neo-modal--ratio');
        wrapper.classList.add('neo-modal--ratio-' + this.options.videoRatio);
        wrapper.classList.add('bg-black');
        this.canClickContent = false;
        let stringAutoplay:string;
        if (videoObj.type == 'vimeo' || videoObj.type == 'youtube') {
          let player;
          // set rel=0 to hide related videos at the end of YT + optional autoplay
          stringAutoplay = this.options.videoAutoplay ? "?rel=0&autoplay=1" : "?rel=0";
          let queryvars = stringAutoplay + this.getUrlParameter(this.options.video);
          if (videoObj.type == 'vimeo') {
            player = 'https://player.vimeo.com/video/';
          } else if (videoObj.type == 'youtube') {
            player = 'https://www.youtube-nocookie.com/embed/';
          }
          const iframe = document.createElement('iframe');
          iframe.onload = () => {
            resolve(content);
          };
          iframe.classList.add('neo-modal--iframe');
          iframe.setAttribute('webkitallowfullscreen', '');
          iframe.setAttribute('mozallowfullscreen', '');
          iframe.setAttribute('allowfullscreen', '');
          iframe.setAttribute('allow', 'autoplay');
          iframe.setAttribute('frameborder', '0');
          iframe.setAttribute('src', player+videoObj.id+queryvars);
          wrapper.appendChild(iframe);
          content.appendChild(wrapper);
          // When set to auto width, default to 100%.
          if ((['auto'].includes(this.options.width as string)) && this.content) {
            this.content.style.width = 'calc(100% - 6rem)';
          }
          else if (this.content) {
            this.content.style.width = '100%';
          }
          this.shareUrl = this.options.video;
          this.downloadUrl = this.options.video;
          this.copyUrl = this.options.video;
          return content;
        }

        const video = document.createElement('video');
        video.setAttribute('src', this.options.video);
        video.innerText = 'Your browser does not support the video tag.';
        if (this.options.videoAutoplay) {
          video.setAttribute('autoplay', '');
        }
        wrapper.appendChild(video);
        content.appendChild(wrapper);
      }
      else {
        content.innerText = 'Video not found.';
      }
    }
    resolve(content);
    return content;
  }

  protected getContentIframe(resolve:(content:HTMLElement) => void):HTMLElement {
    const content = document.createElement('div');
    if (this.options.iframe) {
      const iframe = document.createElement('iframe');
      iframe.classList.add('neo-modal--iframe');
      iframe.setAttribute('webkitallowfullscreen', '');
      iframe.setAttribute('mozallowfullscreen', '');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('src', this.options.iframe);
      iframe.onload = () => {
        resolve(content);
      };
      content.appendChild(iframe);
      // When set to auto width, default to 100%.
      if ((['auto'].includes(this.options.width as string)) && this.content) {
        this.content.style.width = 'calc(100% - 6rem)';
        this.content.style.height = 'calc(100% - 6rem)';
      }
      else if (this.content) {
        this.content.style.width = this.options.width.toString();
        this.content.style.height = this.options.height.toString();
      }
    }
    return content;
  }

  protected buildHeader():HTMLElement|null {
    if (this.header) {
      this.header.remove();
      this.header = null;
    }
    if (this.options.header) {
      const header = document.createElement('div');
      header.classList.add('neo-modal--header');

      const headerStart = document.createElement('div');
      headerStart.classList.add('neo-modal--header-start');
      const headerCenter = document.createElement('div');
      headerCenter.classList.add('neo-modal--header-center');
      const headerEnd = document.createElement('div');
      headerEnd.classList.add('neo-modal--header-end');
      // We store these as they are needed for sizing.
      this.headerStartOut = document.createElement('div');
      this.headerStartOut.classList.add('neo-modal--header-start-out');
      this.headerStartOut.classList.add('neo-modal--header-out');
      this.headerEndOut = document.createElement('div');
      this.headerEndOut.classList.add('neo-modal--header-end-out');
      this.headerEndOut.classList.add('neo-modal--header-out');

      const label = this.buildLabel();
      if (label) {
        headerCenter.appendChild(label);
      }

      this.buildCloseButton();
      if (this.closeButton) {
        if (this.options.closeButton === 'start') {
          headerStart.appendChild(this.closeButton);
        }
        else if (this.options.closeButton === 'start-out') {
          this.headerStartOut.appendChild(this.closeButton);
        }
        else if (this.options.closeButton === 'end') {
          headerEnd.appendChild(this.closeButton);
        }
        else if (this.options.closeButton === 'end-out') {
          this.headerEndOut.appendChild(this.closeButton);
        }
      }

      const numeration = this.buildNumeration();
      if (numeration) {
        if (this.options.numerationPlacement === 'start') {
          headerStart.appendChild(numeration);
        }
        else if (this.options.numerationPlacement === 'end') {
          headerEnd.prepend(numeration);
        }
      }

      const hasHeaderStart = headerStart.childNodes.length > 0;
      const hasHeaderCenter = headerCenter.childNodes.length > 0;
      const hasHeaderEnd = headerEnd.childNodes.length > 0;
      if (hasHeaderStart) {
        header.appendChild(headerStart);
      }
      if (hasHeaderCenter) {
        header.appendChild(headerCenter);
      }
      if (hasHeaderEnd) {
        header.appendChild(headerEnd);
      }
      if (this.headerStartOut.childNodes.length > 0) {
        header.appendChild(this.headerStartOut);
      }
      else {
        this.headerStartOut = null;
      }
      if (this.headerEndOut.childNodes.length > 0) {
        header.appendChild(this.headerEndOut);
      }
      else {
        this.headerEndOut = null;
      }

      if (header.childNodes.length > 0) {
        this.header = header;
        if (this.options.headerInContent) {
          if (this.contentBlock) {
            this.contentBlock.prepend(this.header);
          }
        }
        else if (this.modal) {
          this.modal.appendChild(this.header);
          if (hasHeaderCenter && (hasHeaderStart || hasHeaderEnd)) {
            // We give the elements a moment to render.
            setTimeout(() => {
              if (hasHeaderStart && hasHeaderEnd) {
                const minWidth = Math.max(headerStart.offsetWidth, headerEnd.offsetWidth);
                headerStart.style.minWidth = minWidth + 'px';
                headerEnd.style.minWidth = minWidth + 'px';
              }
              else if (hasHeaderStart) {
                headerCenter.style.marginRight = headerStart.offsetWidth + 'px';
              }
              else {
                headerCenter.style.marginLeft = headerEnd.offsetWidth + 'px';
              }
            }, 100);
          }
        }
        return this.header;
      }
    }
    return null;
  }

  protected buildNumeration():HTMLElement|null {
    if (this.options.numeration) {
      const triggers = this.getGroupTriggers();
      if (triggers && triggers.length > 1) {
        const numeration = document.createElement('div');
        numeration.classList.add('neo-modal--numeration');
        triggers.forEach((trigger, index) => {
          if (numeration && trigger === this.options.trigger) {
            numeration.innerHTML = '<span>' + (index + 1) + '</span> / <span>' + triggers.length + '</span>';
          }
        });
        return numeration;
      }
    }
    return null;
  }

  protected buildFooter():HTMLElement|null {
    if (this.footer) {
      this.footer.remove();
      this.footer = null;
    }
    if (this.options.footer) {
      const footer = document.createElement('div');
      footer.classList.add('neo-modal--footer');

      const inner = document.createElement('div');
      inner.classList.add('neo-modal--footer-inner');

      if (this.options.shareLink && this.shareUrl && typeof navigator.canShare !== 'undefined') {
        inner.insertAdjacentHTML('beforeend', '<a class="neo-modal--tooltip neo-modal--share" data-tippy-theme="modal" data-tippy-content="Share" data-tippy-delay="[200, 0]" target="_blank" href="' + this.shareUrl + '" download>' + this.options.svgOpen + this.options.svgIconShare + this.options.svgClose + '</a>');
        const shareLink = inner.querySelector('.neo-modal--share') as HTMLElement;
        shareLink?.addEventListener('click', (e) => {
          e.preventDefault();
          const share:ShareData = {
            title: this.options.title || '',
            text: this.options.subtitle || '',
            url: this.shareUrl,
          };
          navigator.share(share);
        });
      }

      if (this.options.downloadLink && this.downloadUrl) {
        inner.insertAdjacentHTML('beforeend', '<a class="neo-modal--tooltip neo-modal--download" data-tippy-theme="modal" data-tippy-content="Download" data-tippy-delay="[200, 0]" target="_blank" href="' + this.downloadUrl + '" download>' + this.options.svgOpen + this.options.svgIconDownload + this.options.svgClose + '</a>');
      }

      if (this.options.copyLink && this.copyUrl) {
        const text = 'Copy';
        inner.insertAdjacentHTML('beforeend', '<a class="neo-modal--tooltip neo-modal--copy" data-tippy-theme="modal" data-tippy-content="' + text + '" data-tippy-delay="[200, 0]">'+ this.options.svgOpen + this.options.svgIconLink + this.options.svgClose +'</a>');
        const copyLink = inner.querySelector('.neo-modal--copy') as HTMLTippyElement;
        copyLink?.addEventListener('click', (e) => {
          e.preventDefault();
          const url = this.copyUrl.substring(0, 1) === '/' ? window.location.origin + this.copyUrl : this.copyUrl;
          navigator.clipboard.writeText(url).then(() => {
            if (copyLink.hasOwnProperty('_tippy')) {
              copyLink._tippy.setContent('Copied');
              copyLink._tippy.show();
              setTimeout(() => {
                copyLink._tippy.hide();
                setTimeout(() => {
                  copyLink._tippy.setContent(text);
                }, 1000);
              }, 1000);
            }
          });
        });
      }

      if (inner.childNodes.length > 0) {
        this.footer = footer;
        footer.appendChild(inner);
        if (this.modal) {
          this.modal.appendChild(this.footer);
        }
      }
    }
    return null;
  }

  protected buildContentFooter():HTMLElement|null {
    if (this.footerContent) {
      this.footerContent.remove();
      this.footerContent = null;
    }
    const footer = document.createElement('div');
    footer.classList.add('neo-modal--content-footer');

    if (this.options.buttons) {
      // Smart actions are disabled when buttons are set.
      this.options.smartActions = false;
      const actions = document.createElement('div');
      actions.classList.add('neo-modal--actions');
      for (const [label, callback] of Object.entries(this.options.buttons)) {
        const action = document.createElement('button');
        action.classList.add('neo-modal--btn');
        action.classList.add('btn');
        action.innerHTML = label;
        action.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          callback();
        });
        actions.appendChild(action);
      }
      footer.appendChild(actions);
    }

    if (this.contentInner && this.options.smartActions) {
      const actions = document.createElement('div');
      actions.classList.add('neo-modal--actions');

      const buttons:Array<HTMLElement> = [];

      const formActions = this.contentInner.querySelectorAll<HTMLElement>('.form-actions');
      if (formActions.length > 0) {
        const lastFormAction = formActions[formActions.length - 1] as HTMLElement;
        const form = lastFormAction.closest('form');
        if (form) {
          const neoSize = form.dataset['neoSize'] || null;
          if (neoSize) {
            actions.dataset['neoSize'] = neoSize;
          }
        }
        lastFormAction.classList.add('neo-modal--hide');
        lastFormAction.querySelectorAll('input, button, a').forEach((button) => {
          if (!button.classList.contains('btn-ignore')) {
            buttons.push(button as HTMLElement);
          }
        });
      }
      else {
        this.contentInner.querySelectorAll('form > input[type=submit], form > button, .neo-modal--btn').forEach((button) => {
          if (!button.classList.contains('btn-ignore')) {
            buttons.push(button as HTMLElement);
          }
        });
      }
      if (buttons.length) {
        buttons.forEach((button) => {
          button.classList.add('neo-modal--hide');
          const clone = document.createElement('button');
          clone.classList.add('neo-modal--btn');
          if (button.style.display === 'none') {
            clone.style.display = 'none';
          }
          // Support button and margin classes is defined.
          this.transferClassesWithPrefixes(button, clone, ['btn', 'ml-']);
          if (!clone.classList.length) {
            clone.classList.add('btn');
            if (button.classList.contains('button--primary')) {
              clone.classList.add('btn-primary');
            }
          }
          clone.innerHTML = button.innerHTML || button.getAttribute('value') || 'Click Me';
          clone.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            button.dispatchEvent(new Event('mousedown'));
          });
          clone.addEventListener('click', (e) => {
            // We restore any placeholder content here so that if this is a
            // modal that has a form that has a modal... we move the changed
            // html back into the form before submit.
            this.restoreContentToPlaceholder();
            e.preventDefault();
            e.stopPropagation();
            button.click();
          });
          clone.addEventListener('mouseup', (e) => {
            e.preventDefault();
            e.stopPropagation();
            button.dispatchEvent(new Event('mouseup'));
          });
          actions.appendChild(clone);
        });
        footer.appendChild(actions);
      }
    }

    if (footer.childNodes.length > 0) {
      if (this.contentBlock) {
        this.contentBlock.append(footer);
        this.footerContent = footer;
      }
    }
    return null;
  }

  protected buildLabel():HTMLElement|null {
    const label = document.createElement('div');
    label.classList.add('neo-modal--label');

    if (this.options.title || this.options.subtitle) {
      const title = document.createElement('div');
      title.classList.add('neo-modal--title');

      if (this.options.titleCallback) {
        const callback = this.getFromWindow(this.options.titleCallback);
        if (callback) {
          this.title = document.createElement('h2');
          const titleInner = document.createElement('span');
          callback(this, titleInner);
          this.title.appendChild(titleInner);
        }
      }
      else if (this.options.title) {
        this.title = document.createElement('h2');
        this.title.innerHTML = '<span>' + this.options.title + '</span>';
      }
      if (this.title) {
        title.appendChild(this.title);
        label.classList.add('has-title');
      }

      if (this.options.subtitle) {
        this.subtitle = document.createElement('h5');
        this.subtitle.innerHTML = '<span>' + this.options.subtitle + '</span>';
        title.appendChild(this.subtitle);
        label.classList.add('has-subtitle');
      }

      label.appendChild(title);
    }

    if (this.options.iconMarkup || this.options.icon) {
      this.icon = document.createElement('div');
      this.icon.classList.add('neo-modal--icon');
      if (this.options.iconMarkup) {
        // Rendered on the server by the icon renderer, so it is whatever the
        // icon's library renders, inline SVG included.
        this.icon.innerHTML = this.options.iconMarkup;
      }
      else if (this.options.icon) {
        // A bare class: only a font glyph whose stylesheet is on the page.
        const icon = document.createElement('i');
        if (this.options.iconClasses) {
          this.options.iconClasses.split(' ').forEach((className) => {
            icon.classList.add(className);
          });
        }
        icon.classList.add(this.options.icon);
        this.icon.appendChild(icon);
      }
      label.classList.add('has-icon');
      label.prepend(this.icon);
    }

    return label.childNodes.length > 0 ? label : null;
  }

  protected buildCloseButton():HTMLElement|null {
    if (this.options.closeButton) {
      // A <button>, not an <a href="">. This control dismisses a dialog — it is
      // an action, not a navigation — and the element decides three things the
      // anchor got wrong: Space did nothing (anchors activate on Enter only,
      // Space scrolls the page), screen readers announced a link, and the empty
      // href would reload the page if the click handler ever failed to bind.
      //
      // Neo's base.css styles form buttons, so .neo-modal--close carries the
      // resets that keep this looking exactly as it did as an anchor.
      this.closeButton = document.createElement('button');
      this.closeButton.setAttribute('type', 'button');
      this.closeButton.classList.add('neo-modal--close');
      this.closeButton.classList.add('neo-modal--tooltip');
      this.closeButton.setAttribute('aria-label', 'Close');
      this.closeButton.setAttribute('data-tippy-theme', 'modal');
      this.closeButton.setAttribute('data-tippy-content', 'Close');
      this.closeButton.setAttribute('data-tippy-placement', 'bottom');
      this.closeButton.setAttribute('data-tippy-delay', '500');
      this.closeButton.setAttribute('data-neo-modal-close', 'true');
      const inner = document.createElement('span');
      if (this.options.closeButtonClasses) {
        this.options.closeButtonClasses.split(' ').forEach((className) => {
          inner.classList.add(className);
        });
      }
      if (this.options.closeButtonSvg) {
        inner.innerHTML = this.options.closeButtonSvg;
      }
      this.closeButton.appendChild(inner);
    }
    return this.closeButton;
  }

  protected loaderTimeout:ReturnType<typeof setTimeout>|null = null;
  // How this loader was shown, recorded so that hiding it does not have to
  // re-derive the answer from this.options -- which rebuild() swaps between
  // showLoader() and hideLoader() during gallery navigation. Reading the new
  // item's options to tear down the previous item's loader left the
  // full-viewport scrim painted and the body lock stranded.
  protected loaderCallback:((movement:neoModal.Movement) => void)|null = null;
  protected loaderLocked:boolean = false;
  protected showLoader(delay?:number):void {
    delay = typeof delay === 'number' ? delay : 300;
    if (this.options.loader && !this.loading) {
      this.loading = true;
      if (typeof this.options.loader === 'function') {
        this.loaderCallback = this.options.loader as (movement:neoModal.Movement) => void;
        this.loaderCallback('in');
      }
      else {
        this.loaderCallback = null;
        this.loaderTimeout = setTimeout(() => {
          if (this.wrapper) {
            if (typeof bodyScrollLock !== 'undefined') {
              bodyScrollLock.lock();
            }
            else {
              document.body.classList.add('has-neo-modal--loader');
            }
            this.loaderLocked = true;
            this.loader = document.createElement('div');
            this.loader.classList.add('neo-modal--loader');
            this.loader.innerHTML = '<div><div class="neo-modal--spinner"><div></div><div></div></div></div>';
            if (this.options.loaderColor) {
              this.loader.style.setProperty('--modal-loader-color', this.options.loaderColor);
            }
            if (this.options.loaderColorBg) {
              this.loader.style.setProperty('--modal-loader-bg', this.options.loaderColorBg);
            }
            this.wrapper.appendChild(this.loader);
            this.animateIn(this.loader, 'loader');
          }
        }, delay || 0);
      }
    }
  }

  protected hideLoader():void {
    clearTimeout(this.loaderTimeout as ReturnType<typeof setTimeout>);
    this.loaderTimeout = null;
    if (!this.loading) {
      return;
    }
    this.loading = false;
    // Tear down the way this loader was actually shown. Gating on
    // this.options.loader here meant a loader shown for one gallery item could
    // not be hidden once the next item's options replaced it.
    if (this.loaderCallback) {
      this.loaderCallback('out');
      this.loaderCallback = null;
      return;
    }
    if (this.loaderLocked) {
      if (typeof bodyScrollLock !== 'undefined') {
        bodyScrollLock.unlock();
      }
      else {
        document.body.classList.remove('has-neo-modal--loader');
      }
      this.loaderLocked = false;
    }
    if (this.loader) {
      // Captured, because the shared slot may be reassigned by a loader shown
      // again before this one finishes animating out.
      const loader = this.loader;
      this.loader = null;
      this.animateOut(loader, 'loader', () => {
        loader.remove();
      });
    }
  }

  protected scrollLock():void {
    if (this.options.bodyLock) {
      if (typeof bodyScrollLock !== 'undefined') {
        if (this.contentInner) {
          bodyScrollLock.lock(this.contentInner);
        }
      }
      else {
        document.body.classList.add('neo-modal--body-lock');
      }
    }
  }

  protected scrollUnlock():void {
    if (this.options.bodyLock) {
      if (typeof bodyScrollLock !== 'undefined') {
        if (this.contentInner) {
          bodyScrollLock.unlock(this.contentInner);
        }
      }
      else {
        document.body.classList.remove('neo-modal--body-lock');
      }
    }
  }

  protected toggle():void {
    if (this.isOpen) {
      this.close();
    }
    else {
      this.open();
    }
  }

  public open():void {
    if (!this.options.nest) {
      NeoModal.closeTop();
    }
    if (!this.options.trigger) {
      this.trigger = document.activeElement as HTMLElement;
    }
    this.isOpen = true;
    // Re-opening during the out-animation reuses the element that close() is
    // still tearing down, and `neo-modal--closing` is only ever added, never
    // removed. Left on, it excludes this modal from its own stack -- so depth
    // came up short and the backdrop teardown it gates never ran.
    this.modal?.classList.remove('neo-modal--closing');
    this.originalOptions = Object.assign({}, this.options);
    this.buildStack();
    this.build().then(() => {
      this.eventBeforeOpen.trigger(this);
      setTimeout(() => {
        this.doOpen();
      });
    });
  }

  protected doOpen():void {
    // open() defers this behind build() and a timeout, so a close() in between
    // can have removed the modal already. Everything below dereferences it --
    // getFixedOrStickyParents() walks parentElement from it -- and the casts
    // hid that from the compiler.
    if (!this.modal) {
      return;
    }
    this.eventOpen.trigger(this);
    // this.watchInterval = setInterval(this.watch.bind(this), 200);
    this.modal?.style.setProperty('visibility', '');
    this.modal?.style.setProperty('pointer-events', '');

    // Clear a path so modal is not blocked by fixed/sticky parents.
    this.parentsFixedSticky = this.getFixedOrStickyParents(this.modal as HTMLElement);
    this.getFixedOrStickyParents(this.modal as HTMLElement).forEach((element) => {
      element.classList.add('neo-modal-disable-position');
    });

    this.transitionBodyIn();
    this.scrollLock();

    // Nest other modals. This modal is now the top of the stack, so everything
    // already open drops a level.
    const modals = NeoModal.openModals();
    this.depth = modals.length;
    NeoModal.restack();
    if (modals.length > 1) {
      const modal = modals[modals.length - 2] as neoModal.NeoModalElement;
      if (modal.neoModal) {
        (modal.neoModal as unknown as NeoModal).focusIn();
      }
    }

    if (this.header) {
      if (!this.options.headerInContent) {
        this.animateIn(this.header, 'header');
      }
      else if (this.headerStartOut || this.headerEndOut) {
        if (this.headerStartOut) {
          this.animateIn(this.headerStartOut, 'header');
        }
        if (this.headerEndOut) {
          this.animateIn(this.headerEndOut, 'header');
        }
      }
      if (this.options.headerAnimate) {
        if (this.title) {
          this.animateIn(this.title.parentElement || this.title, 'title');
        }
        if (this.subtitle) {
          this.animateIn(this.subtitle, 'subtitle');
        }
        if (this.icon) {
          this.animateIn(this.icon, 'icon');
        }
        if (this.closeButton) {
          this.animateIn(this.closeButton, 'closeButton');
        }
      }
    }
    if (this.prev) {
      this.animateIn(this.prev, 'navPrev');
    }
    if (this.next) {
      this.animateIn(this.next, 'navNext');
    }
    if (this.footer) {
      this.animateIn(this.footer, 'footer');
    }
    if (this.contentBlock) {
      this.animateIn(this.contentBlock, 'content', () => {
        this.finishOpen();
      });
    }
    else {
      this.finishOpen();
    }
  }

  protected finishOpen():void {
    if (!NeoModal.trapping) {
      NeoModal.trapping = true;
      document.addEventListener('keydown', NeoModal.trapFocus);
    }
    if (this.options.navKeyboard) {
      this.boundKeyboardDown = this.onKeyboardDown.bind(this);
      this.boundKeyboardUp = this.onKeyboardUp.bind(this);
      document.body.addEventListener('keydown', this.boundKeyboardDown);
      document.body.addEventListener('keyup', this.boundKeyboardUp);
    }

    if (this.options.fit) {
      this.boundFocusWatch = this.focusWatch.bind(this);
      document.body.addEventListener('mousemove', this.boundFocusWatch, false);
      this.focusWatch();
    }

    // size() writes the --modal-* custom properties that content lays itself
    // out against, and decides the flush state from the container width. It
    // ran only on build and on content mutation, so rotating a device or
    // resizing the window left both stale. Debounced through rAF because a
    // resize fires continuously and size() reads layout.
    this.boundResize = () => {
      if (this.resizeFrame !== null) {
        return;
      }
      this.resizeFrame = requestAnimationFrame(() => {
        this.resizeFrame = null;
        if (this.modal) {
          this.size();
        }
      });
    };
    window.addEventListener('resize', this.boundResize);

    // A help badge is a button drawn into a field's label, ahead of the field
    // it explains, so the first field carrying a description would otherwise
    // take focus on its badge rather than itself -- and focus is what shows
    // the badge's tooltip, which then greeted every opening of the modal.
    const focusableElements = 'a[href], details, [tabindex]:not([data-neo-tooltip-help])';
    const focusableFormElements = 'input:not([type=hidden]):not([type=checkbox]), textarea, select, button:not([data-neo-tooltip-help])';
    const focusableElement = (this.options.inputFocus === true ? this.contentInner?.querySelector<HTMLElement>(
      focusableFormElements
    ) : null) || this.modal?.querySelector<HTMLElement>(
      focusableElements
    ) || this.contentInner?.querySelector<HTMLElement>(
      focusableElements
    );
    if (focusableElement && focusableElement !== document.body) {
      // `preventScroll` because focusing scrolls the element's nearest
      // scrollable ancestor into view, and here that ancestor is the modal's
      // own content pane. A modal holding a whole page of content therefore
      // opened part-way down — as far down as its first focusable element
      // happened to sit. Measured at 1139px on a page whose first focusable
      // element was a collapsed panel's toggle, so the reader arrived with the
      // heading already scrolled away.
      //
      // It presents as the modal "jumping" on open, and it varies with the
      // content loaded, which makes it read as a content bug rather than a
      // focus one: a page whose first link sits near the top looks fine, the
      // next one does not.
      //
      // Focus still moves, so keyboard and screen-reader behaviour is
      // unchanged; only the scrolling side effect is suppressed.
      focusableElement.focus({ preventScroll: true });
      if (focusableElement instanceof HTMLInputElement) {
        focusableElement.select();
      }
    }
    else if (this.options.trigger) {
      this.options.trigger.blur();
    }

    this.buildTooltips();
    this.eventAfterOpen.trigger(this);

    if (this.contentInner) {
      // Watch for changes in the content.
      const callback = (mutationsList:any, _observer:any) => {
        for(const mutation of mutationsList) {
          if (mutation.type === 'childList') {
            this.refreshContent();
          }
        }
        this.size();
      };
      this.observer = new MutationObserver(callback);
      this.observer.observe(this.contentInner, {
        childList: true, // Watch for addition/removal of child nodes
        subtree: true, // Watch for changes to descendants of the target node
      });
    }
  }

  public close():void {
    this.isOpen = false;
    this.modal?.classList.add('neo-modal--closing');
    this.eventBeforeClose.trigger(this);
    if (this.observer) {
      this.observer.disconnect();
    }
    // clearInterval(this.watchInterval as ReturnType<typeof setInterval>);
    this.doClose().then(() => {
      this.finishClose();
    });

    const trigger = this.options.trigger || this.trigger;
    if (trigger && trigger !== document.body) {
      trigger.focus();
    }
  }

  protected doClose():Promise<void> {
    return new Promise((resolve) => {
      this.eventClose.trigger(this);

      this.transitionBodyOut();

      // Unnest other modals. close() has already taken this one out of the
      // stack, so whatever is left rises a level and the last of them is the
      // new top: it gets its chrome back and re-asserts its own wrapper and
      // backdrop styling, which this modal overwrote when it stacked on top.
      const modals = NeoModal.openModals();
      NeoModal.restack();
      if (modals.length > 0) {
        const modal = modals[modals.length - 1] as neoModal.NeoModalElement;
        if (modal.neoModal) {
          (modal.neoModal as unknown as NeoModal).focusOut();
          (modal.neoModal as unknown as NeoModal).buildStack();
        }
      }

      if (this.backdrop && this.depth === 1 && window.getComputedStyle(this.backdrop).display !== 'none') {
        this.animateOut(this.backdrop, 'backdrop');
      }
      if (this.header) {
        if (!this.options.headerInContent) {
          this.animateOut(this.header, 'header');
        }
        if (this.options.headerAnimate) {
          if (this.title) {
            this.animateOut(this.title.parentElement || this.title, 'title');
          }
          if (this.subtitle) {
            this.animateOut(this.subtitle, 'subtitle');
          }
          if (this.icon) {
            this.animateOut(this.icon, 'icon');
          }
          if (this.closeButton) {
            this.animateOut(this.closeButton, 'closeButton');
          }
        }
      }
      if (this.prev) {
        this.animateOut(this.prev, 'navPrev');
      }
      if (this.next) {
        this.animateOut(this.next, 'navNext');
      }
      if (this.footer) {
        this.animateOut(this.footer, 'footer');
      }
      if (this.contentBlock) {
        this.animateOut(this.contentBlock, 'content', () => {
          resolve();
        });
      }
      else {
        resolve();
      }
    });
  }

  protected finishClose():void {
    // A loader scheduled but not yet painted would otherwise appear after the
    // modal it belonged to is gone, and take the body lock with it.
    this.hideLoader();

    // The focus watcher re-arms itself on a timer. Left running, it fired
    // three seconds after close, animated detached chrome and set focused =
    // true on an instance that is reused the next time its trigger is clicked.
    clearTimeout(this.focusTimeout as ReturnType<typeof setTimeout>);
    this.focusTimeout = null;
    this.focused = false;
    this.focusing = false;

    // Restore content into placeholder.
    this.restoreContentToPlaceholder();

    // Restore any fixed/sticky parents that were disabled.
    this.parentsFixedSticky?.forEach((element) => {
      element.classList.remove('neo-modal-disable-position');
    });

    this.eventAfterClose.trigger(this);

    this.scrollUnlock();
    this.remove();
    this.removeWrapper();

    // this.modal?.asdf

    if (this.popper) {
      this.popper.destroy();
    }

    // Restore original options if modal has been rebuild.
    if (this.originalOptions) {
      this.options = this.originalOptions;
      this.originalOptions = null;
    }

    // Detach whatever was actually attached, rather than re-deriving it from
    // this.options -- which rebuild() may have swapped, and which the block
    // above has just restored, so the add-gate and the remove-gate can no
    // longer disagree.
    if (this.boundKeyboardDown) {
      document.body.removeEventListener('keydown', this.boundKeyboardDown);
      this.boundKeyboardDown = null;
    }
    if (this.boundKeyboardUp) {
      document.body.removeEventListener('keyup', this.boundKeyboardUp);
      this.boundKeyboardUp = null;
    }
    this.wrapper = null;
    if (this.boundFocusWatch) {
      document.body.removeEventListener('mousemove', this.boundFocusWatch);
      this.boundFocusWatch = null;
    }
    if (this.boundResize) {
      window.removeEventListener('resize', this.boundResize);
      this.boundResize = null;
    }
    if (this.resizeFrame !== null) {
      cancelAnimationFrame(this.resizeFrame);
      this.resizeFrame = null;
    }
  }

  /**
   * Return content borrowed from the page to where it came from.
   *
   * Identity and position are held together, so this cannot restore the wrong
   * node and cannot leave the placeholder stranded: either the pair is present
   * and the swap happens, or there is nothing to do.
   */
  protected restoreContentToPlaceholder(): void {
    if (!this.adoptedContent) {
      return;
    }
    const { node, placeholder } = this.adoptedContent;
    this.adoptedContent = null;
    placeholder.parentNode?.replaceChild(node, placeholder);
  }

  protected globalInit():void {
    document.body.classList.add('has-neo-modal');
  }

  protected globalDestroy():void {
    document.body.classList.remove('has-neo-modal');
  }

  // GENERIC GETTERS
  // --------------------------------------------------------------------------
  public getModal():HTMLElement|null {
    return this.modal;
  }

  public getContent():HTMLElement|null {
    return this.contentInner;
  }

  // HELPERS
  // --------------------------------------------------------------------------

  /**
   * Retrieves a value from the window object using a string path
   * @param path A dot-separated path like "document.body" or "localStorage.getItem"
   * @returns The value at the specified path or undefined if not found
   */
  protected getFromWindow<T = any>(path: string): T | undefined {
    if (!path) {
      return undefined;
    }

    // Split the path into segments
    const pathSegments = path.split('.');

    // Start with the window object
    let current: any = window;

    // Traverse the path
    for (const segment of pathSegments) {
      // If current becomes undefined/null or the property doesn't exist, return undefined
      if (current === undefined || current === null || !(segment in current)) {
        return undefined;
      }

      // Move to the next object in the path
      current = current[segment];
    }

    return current as T;
  }

  /**
   * Transfers classes from one element to another based on specified prefixes
   * @param sourceElement The element to transfer classes from
   * @param targetElement The element to transfer classes to
   * @param prefixes An array of prefixes to filter the classes
   */
  protected transferClassesWithPrefixes(
    sourceElement: HTMLElement,
    targetElement: HTMLElement,
    prefixes: string[]
  ): void {
    const sourceClasses = Array.from(sourceElement.classList);

    const classesToTransfer = sourceClasses.filter(className =>
      prefixes.some(prefix => className.startsWith(prefix))
    );

    classesToTransfer.forEach(className => {
      targetElement.classList.add(className);
    });
  }

  protected getFixedOrStickyParents(element: HTMLElement): HTMLElement[] {
    const fixedOrStickyParents: HTMLElement[] = [];
    let currentElement: HTMLElement | null = element.parentElement;

    while (currentElement) {
      const computedStyle = window.getComputedStyle(currentElement);
      const position = computedStyle.getPropertyValue('position');

      if (position === 'fixed' || position === 'sticky') {
        fixedOrStickyParents.push(currentElement);
      }

      currentElement = currentElement.parentElement;
    }

    return fixedOrStickyParents;
  }

  protected getParentsWithClass(element: HTMLElement, className: string): HTMLElement[] {
    const parentsWithClass: HTMLElement[] = [];
    let currentElement: HTMLElement | null = element.parentElement;

    while (currentElement) {
      if (currentElement.classList.contains(className)) {
        parentsWithClass.push(currentElement);
      }

      currentElement = currentElement.parentElement;
    }

    return parentsWithClass;
  }

  /**
   * Parse Youtube or Vimeo videos and get host & ID
   */
  protected parseVideo(url:string):{type:string, id:string}|null {
    let type:string = '';
    let vid:string = '';
    let match;
    let regYt = /(https?:\/\/)?((www\.)?(youtube(-nocookie)?|youtube.googleapis)\.com.*(v\/|v=|vi=|vi\/|e\/|embed\/|user\/.*\/u\/\d+\/)|youtu\.be\/)([_0-9a-z-]+)/i;
    match = url.match(regYt);
    if (match && match[7]) {
      type = 'youtube';
      vid = match[7];
    } else {
      let regVim = /^.*(vimeo\.com\/)((channels\/[A-z]+\/)|(groups\/[A-z]+\/videos\/))?([0-9]+)/;
      match = url.match(regVim);
      if (match && match[5]) {
        type = 'vimeo';
        vid = match[5];
      }
    }
    if (type && vid) {
      return {
        type: type,
        id: vid
      };
    }
    return null;
  }

  /**
   * Get additional url parameters
   */
  protected getUrlParameter(url:string) {
    let result = '';
    let sPageURL = decodeURIComponent(url);
    let firstsplit = sPageURL.split('?');
    if (firstsplit[1] !== undefined) {
      let sURLVariables = firstsplit[1].split('&');
      let sParameterName;
      let i;
      for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');
        result = result + '&'+ sParameterName[0]+'='+ sParameterName[1];
      }
    }
    return encodeURI(result);
  }

  // ANIMATIONS
  // --------------------------------------------------------------------------

  protected transitionBodyIn():void {
    // `> 1` because this modal is already in the stack by now: anything beyond
    // it is a modal that was open first and has already done this.
    const modals = NeoModal.openModals();
    if (modals.length > 1) {
      return;
    }
    if (this.options.bodyTransitionScale || this.options.bodyTransitionBlur) {
      const body = document.querySelector(this.options.bodySelector);
      if (body) {
        body.classList.add('neo-modal--body-transition');
        setTimeout(() => {
          body.classList.add(...this.transitionBodyClasses());
        });
      }
    }
  }

  protected transitionBodyOut():void {
    // Not `> 1` as on the way in: close() has already dropped this modal from
    // the stack, so a single survivor here is another modal still on screen,
    // and the page behind it has to stay scaled and blurred for it.
    const modals = NeoModal.openModals();
    if (modals.length > 0) {
      return;
    }
    if (this.options.bodyTransitionScale || this.options.bodyTransitionBlur) {
      const body = document.querySelector(this.options.bodySelector);
      if (body) {
        body.classList.remove(...this.transitionBodyClasses());
        // A previous close may have left one attached: if no transition ever
        // runs, the handler below never fires and never removes itself.
        if (this.bodyTransitionEnd) {
          body.removeEventListener('transitionend', this.bodyTransitionEnd);
        }
        this.bodyTransitionEnd = (event:Event) => {
          // transitionend bubbles, so any transition on anything inside the
          // page wrapper would otherwise strip the class early.
          if (event.target !== body) {
            return;
          }
          if (this.bodyTransitionEnd) {
            body.removeEventListener('transitionend', this.bodyTransitionEnd);
            this.bodyTransitionEnd = null;
          }
          body.classList.remove('neo-modal--body-transition');
        };
        body.addEventListener('transitionend', this.bodyTransitionEnd);
      }
    }
  }

  protected transitionBodyClasses():Array<string> {
    const classes = [];
    if (this.options.bodyTransitionScale) {
      classes.push('neo-modal--body-scale');
    }
    if (this.options.bodyTransitionBlur) {
      classes.push('neo-modal--body-blur');
    }
    return classes;
  }

  protected animate(el:HTMLElement, key:string, direction:neoModal.Movement, callback?:Function|null, speed?:string):void {
    const op = direction.charAt(0).toUpperCase() + direction.slice(1);
    const animationKey = key + 'Animate' + op as keyof neoModal.NeoModalOptions;
    // An empty animation name is the "None" choice. It has to take the no-op
    // branch below: adding `neo-animate--` starts no animation, so the
    // animationend that fires our callback would never arrive, and for an
    // out-animation that callback is what completes the close.
    if (typeof this.options[animationKey] === 'string' && this.options[animationKey] !== '') {
      const animation = this.options[animationKey];
      const animationSpeed = key + 'Animate' + op + 'Speed' as keyof neoModal.NeoModalOptions;
      const animationDelay = key + 'Animate' + op + 'Delay' as keyof neoModal.NeoModalOptions;
      const parentCallback = (event:AnimationEvent) => {
        // animationend/animationcancel bubble. Without this guard a descendant
        // finishing its own animation -- injected content carrying
        // neo-animate--* reveals, or the zoom rules on .neo-modal--content --
        // completes this element's run, stripping its classes mid-flight and,
        // for an out-animation, hiding it and resolving the close early.
        if (event.target !== el) {
          return;
        }
        el.removeEventListener('animationend', parentCallback);
        el.removeEventListener('animationcancel', parentCallback);
        el.classList.remove('neo-animate--animated');
        el.classList.remove('neo-animate--' + animation);
        if (typeof this.options[animationSpeed] === 'string') {
          el.classList.remove('neo-animate--' + this.options[animationSpeed]);
        }
        if (typeof this.options[animationDelay] === 'string') {
          el.classList.remove('neo-animate--delay-' + this.options[animationDelay]);
        }
        if (direction === 'out') {
          el.style.display = 'none';
        }
        if (callback) {
          callback();
        }
      };
      el.addEventListener('animationend', parentCallback);
      el.addEventListener('animationcancel', parentCallback);
      el.style.display = '';
      el.classList.add('neo-animate--' + animation);
      if (speed || typeof this.options[animationSpeed] === 'string') {
        el.classList.add('neo-animate--' + (speed || this.options[animationSpeed]));
      }
      if (typeof this.options[animationDelay] === 'string') {
        el.classList.add('neo-animate--delay-' + this.options[animationDelay]);
      }
      el.classList.add('neo-animate--animated');
    }
    else if (callback) {
      callback();
    }
  }

  protected animateIn(el:HTMLElement, key:string, callback?:Function|null, speed?:string):void {
    this.animate(el, key, 'in', callback, speed);
  }

  protected animateOut(el:HTMLElement, key:string, callback?:Function|null, speed?:string):void {
    this.animate(el, key, 'out', callback, speed);
  }

  // UTILITIES
  // --------------------------------------------------------------------------

  protected getAbsoluteHeight(el:HTMLElement|string) {
    // Get the DOM Node if you pass in a string
    el = (typeof el === 'string') ? document.querySelector(el) as HTMLElement : el;

    var styles = window.getComputedStyle(el);
    var margin = parseFloat(styles['marginTop']) +
                 parseFloat(styles['marginBottom']);

    return Math.ceil(el.offsetHeight + margin);
  }

}

window.NeoModal = NeoModal as unknown as neoModal.NeoModalStatic;

export default NeoModal;
