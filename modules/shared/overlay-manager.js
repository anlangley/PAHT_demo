/**
 * overlay-manager.js
 * Centralized overlay system for Modals, Drawers, Popovers, and Confirm Dialogs
 */
const OverlayManager = (function() {
  let root = null;
  const overlayStack = []; // track active overlays for Escape key handling

  function ensureRoot() {
    if (!root) {
      root = document.getElementById('overlay-root');
      if (!root) {
        root = document.createElement('div');
        root.id = 'overlay-root';
        document.body.appendChild(root);
      }
    }
  }

  function updateScrollLock() {
    // Only lock body scroll if there is at least one modal or drawer open
    const hasLockingOverlay = overlayStack.some(ov => ov.type === 'modal' || ov.type === 'drawer');
    if (hasLockingOverlay) {
      document.body.classList.add('ov-scroll-locked');
    } else {
      document.body.classList.remove('ov-scroll-locked');
    }
  }

  function pushOverlay(element, type, closeFn) {
    overlayStack.push({ element, type, closeFn });
    updateScrollLock();
  }

  function removeOverlay(element) {
    const idx = overlayStack.findIndex(ov => ov.element === element);
    if (idx > -1) {
      overlayStack.splice(idx, 1);
    }
    if (element.parentNode) {
      element.remove();
    }
    updateScrollLock();
  }

  function handleGlobalKeydown(e) {
    if (e.key === 'Escape' && overlayStack.length > 0) {
      const topOverlay = overlayStack[overlayStack.length - 1];
      if (topOverlay.closeFn) {
        topOverlay.closeFn();
      } else {
        removeOverlay(topOverlay.element);
      }
    }
  }

  function handleOutsideClick(e) {
    // Check if the click is outside all popovers. If so, close them.
    // Start from the top of the stack and close popovers if click is outside.
    for (let i = overlayStack.length - 1; i >= 0; i--) {
      const ov = overlayStack[i];
      if (ov.type === 'popover') {
        const popoverEl = ov.element;
        // Check if click was inside this popover or its trigger
        if (!popoverEl.contains(e.target) && (!ov.trigger || !ov.trigger.contains(e.target))) {
          if (ov.closeFn) ov.closeFn();
          else removeOverlay(popoverEl);
        }
      }
    }
  }

  // Setup global listeners once
  document.addEventListener('keydown', handleGlobalKeydown);
  document.addEventListener('click', handleOutsideClick, true);

  /**
   * Collision Detection & Positioning logic for Popovers
   */
  function positionFloatingElement(trigger, popover, placement = 'bottom-start') {
    const rect = trigger.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    
    // Default offsets
    const padding = 8;
    let top = 0;
    let left = 0;

    // Default: bottom-start
    if (placement.startsWith('bottom')) {
      top = rect.bottom + 4;
      left = rect.left;
    }

    // Flip: if overflows bottom viewport, put it on top
    if (top + popRect.height > window.innerHeight - padding) {
      top = rect.top - popRect.height - 4;
    }

    // Shift: if overflows right viewport, shift left
    if (left + popRect.width > window.innerWidth - padding) {
      left = window.innerWidth - popRect.width - padding;
    }
    // Shift: if overflows left viewport (due to previous shift or original position)
    if (left < padding) {
      left = padding;
    }

    // Prevent top overflow
    if (top < padding) {
      top = padding;
      // If it still overflows bottom, add internal scroll constraint
      popover.style.maxHeight = `${window.innerHeight - padding * 2}px`;
    }

    popover.style.top = `${top}px`;
    popover.style.left = `${left}px`;
  }

  return {
    openModal: function({ title, body, footer, warn, width }) {
      ensureRoot();
      const backdrop = document.createElement('div');
      backdrop.className = `ov-backdrop ov-modal-backdrop`;
      
      const modal = document.createElement('div');
      modal.className = `ov-modal ${warn ? 'warn' : ''}`;
      if (width) modal.style.width = width;

      modal.innerHTML = `
        <div class="ov-header">
          <h2>${title}</h2>
          <button type="button" class="ov-close" aria-label="Close">×</button>
        </div>
        <div class="ov-body">${body}</div>
        ${footer ? `<div class="ov-footer">${footer}</div>` : ''}
      `;

      backdrop.appendChild(modal);
      root.appendChild(backdrop);

      const closeFn = () => removeOverlay(backdrop);
      
      modal.querySelector('.ov-close').addEventListener('click', closeFn);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeFn(); // Close on backdrop click (optional UX)
      });

      pushOverlay(backdrop, 'modal', closeFn);
      return { element: backdrop, close: closeFn };
    },

    openDrawer: function({ title, body, footer, width }) {
      ensureRoot();
      const backdrop = document.createElement('div');
      backdrop.className = `ov-backdrop ov-drawer-backdrop`;
      
      const drawer = document.createElement('div');
      drawer.className = 'ov-drawer';
      if (width) drawer.style.width = width;

      drawer.innerHTML = `
        <div class="ov-header">
          <h2>${title}</h2>
          <button type="button" class="ov-close" aria-label="Close">×</button>
        </div>
        <div class="ov-body">${body}</div>
        ${footer ? `<div class="ov-footer">${footer}</div>` : ''}
      `;

      backdrop.appendChild(drawer);
      root.appendChild(backdrop);

      const closeFn = () => removeOverlay(backdrop);
      
      drawer.querySelector('.ov-close').addEventListener('click', closeFn);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeFn();
      });

      pushOverlay(backdrop, 'drawer', closeFn);
      return { element: backdrop, close: closeFn };
    },

    openPopover: function(trigger, contentHTML, options = {}) {
      ensureRoot();
      
      const popover = document.createElement('div');
      popover.className = 'ov-popover';
      if (options.className) popover.classList.add(options.className);
      popover.innerHTML = contentHTML;
      
      // Temporarily append to measure size (with opacity 0 set in CSS)
      root.appendChild(popover);
      
      positionFloatingElement(trigger, popover, options.placement || 'bottom-start');
      
      // Re-position on scroll
      const scrollHandler = () => {
        positionFloatingElement(trigger, popover, options.placement || 'bottom-start');
      };
      window.addEventListener('scroll', scrollHandler, true);

      const closeFn = () => {
        window.removeEventListener('scroll', scrollHandler, true);
        removeOverlay(popover);
      };

      // In case trigger elements handle click locally and stop propagation, 
      // we store the trigger in the overlayStack item for outside click check
      const overlayItem = { element: popover, type: 'popover', closeFn, trigger };
      overlayStack.push(overlayItem);
      updateScrollLock();

      return { element: popover, close: closeFn };
    },

    openConfirm: function({ title, message, onConfirm, warn = true }) {
      const bodyHTML = `<p style="margin:0;font-size:15px;line-height:1.5;">${message}</p>`;
      const footerHTML = `
        <button type="button" class="ov-btn" data-confirm-action="cancel">Hủy</button>
        <button type="button" class="ov-btn ${warn ? 'danger' : 'primary'}" data-confirm-action="ok">Xác nhận</button>
      `;
      
      const modalInstance = this.openModal({ title, body: bodyHTML, footer: footerHTML, warn, width: '420px' });
      
      modalInstance.element.querySelector('[data-confirm-action="cancel"]').addEventListener('click', () => {
        modalInstance.close();
      });
      
      modalInstance.element.querySelector('[data-confirm-action="ok"]').addEventListener('click', () => {
        modalInstance.close();
        if (onConfirm) onConfirm();
      });
    },

    closeAll: function() {
      while(overlayStack.length > 0) {
        const top = overlayStack[overlayStack.length - 1];
        if (top.closeFn) top.closeFn();
        else removeOverlay(top.element);
      }
    }
  };
})();
