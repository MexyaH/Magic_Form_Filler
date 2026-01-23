// Auto Form Filler - Content Script
// Detects common form fields and fills them with dummy data

(function() {
  'use strict';

  // ============================================
  // DUMMY DATA GENERATOR
  // ============================================
  const DummyData = {
    // Personal Info
    firstNames: ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily', 'James', 'Emma', 'Robert', 'Olivia'],
    lastNames: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Martinez', 'Wilson'],
    
    // Generate random data
    random: (arr) => arr[Math.floor(Math.random() * arr.length)],
    randomInt: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
    
    // Personal
    firstName: function() { return this.random(this.firstNames); },
    lastName: function() { return this.random(this.lastNames); },
    fullName: function() { return `${this.firstName()} ${this.lastName()}`; },
    
    // Contact
    email: function() {
      const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'example.com', 'test.com'];
      return `${this.firstName().toLowerCase()}${this.randomInt(1, 999)}@${this.random(domains)}`;
    },
    phone: function() {
      return `(${this.randomInt(200, 999)}) ${this.randomInt(200, 999)}-${this.randomInt(1000, 9999)}`;
    },
    phoneSimple: function() {
      return `${this.randomInt(200, 999)}${this.randomInt(200, 999)}${this.randomInt(1000, 9999)}`;
    },
    
    // Address
    street: function() {
      const streets = ['Main St', 'Oak Ave', 'Pine Rd', 'Maple Dr', 'Cedar Ln', 'Elm Blvd', 'Park Way'];
      return `${this.randomInt(100, 9999)} ${this.random(streets)}`;
    },
    city: function() {
      const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'San Diego', 'Dallas', 'Austin'];
      return this.random(cities);
    },
    state: function() {
      const states = ['CA', 'TX', 'NY', 'FL', 'IL', 'PA', 'OH', 'GA', 'NC', 'MI'];
      return this.random(states);
    },
    statesFull: function() {
      const states = ['California', 'Texas', 'New York', 'Florida', 'Illinois', 'Pennsylvania', 'Ohio', 'Georgia'];
      return this.random(states);
    },
    zip: function() { return String(this.randomInt(10000, 99999)); },
    country: function() { return 'United States'; },
    
    // Account
    username: function() {
      const adjectives = ['cool', 'super', 'mega', 'ultra', 'pro', 'fast', 'smart'];
      return `${this.random(adjectives)}${this.firstName().toLowerCase()}${this.randomInt(1, 999)}`;
    },
    password: function() {
      return `Test@${this.randomInt(1000, 9999)}Pass!`;
    },
    
    // Dates
    birthDate: function() {
      const year = this.randomInt(1970, 2000);
      const month = String(this.randomInt(1, 12)).padStart(2, '0');
      const day = String(this.randomInt(1, 28)).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    birthDateUS: function() {
      const year = this.randomInt(1970, 2000);
      const month = String(this.randomInt(1, 12)).padStart(2, '0');
      const day = String(this.randomInt(1, 28)).padStart(2, '0');
      return `${month}/${day}/${year}`;
    },
    birthYear: function() { return String(this.randomInt(1970, 2000)); },
    birthMonth: function() { return String(this.randomInt(1, 12)).padStart(2, '0'); },
    birthDay: function() { return String(this.randomInt(1, 28)).padStart(2, '0'); },
    
    // Company
    company: function() {
      const names = ['Acme Corp', 'Tech Solutions', 'Global Industries', 'Innovation Labs', 'Digital Services'];
      return this.random(names);
    },
    jobTitle: function() {
      const titles = ['Software Engineer', 'Product Manager', 'Designer', 'Analyst', 'Consultant', 'Developer'];
      return this.random(titles);
    },
    
    // Web
    website: function() {
      return `https://www.example${this.randomInt(1, 999)}.com`;
    },
    
    // Financial (fake)
    creditCard: function() {
      return `4111${this.randomInt(1000, 9999)}${this.randomInt(1000, 9999)}${this.randomInt(1000, 9999)}`;
    },
    cvv: function() { return String(this.randomInt(100, 999)); },
    expMonth: function() { return String(this.randomInt(1, 12)).padStart(2, '0'); },
    expYear: function() { return String(this.randomInt(2025, 2030)); },
    
    // Misc
    age: function() { return String(this.randomInt(18, 65)); },
    ssn: function() { return `${this.randomInt(100, 999)}-${this.randomInt(10, 99)}-${this.randomInt(1000, 9999)}`; },
    
    // Lorem text
    sentence: function() {
      const sentences = [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Ut enim ad minim veniam, quis nostrud exercitation.',
        'Duis aute irure dolor in reprehenderit in voluptate velit.',
        'Excepteur sint occaecat cupidatat non proident sunt in culpa.'
      ];
      return this.random(sentences);
    },
    paragraph: function() {
      return 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.';
    }
  };

  // ============================================
  // FIELD DETECTION PATTERNS
  // ============================================
  const fieldPatterns = {
    // Personal
    firstName: {
      patterns: ['first.?name', 'fname', 'given.?name', 'forename', 'first$', 'nombre', 'nome$'],
      generator: () => DummyData.firstName()
    },
    lastName: {
      patterns: ['last.?name', 'lname', 'surname', 'family.?name', 'last$', 'apellido', 'cognome'],
      generator: () => DummyData.lastName()
    },
    fullName: {
      patterns: ['^name$', 'full.?name', 'your.?name', 'contact.?name', 'customer.?name', 'cliente', 'nominativo'],
      generator: () => DummyData.fullName()
    },
    
    // Contact
    email: {
      patterns: ['e.?mail', 'correo', 'posta'],
      generator: () => DummyData.email()
    },
    phone: {
      patterns: ['phone', 'tel', 'mobile', 'cell', 'telefono', 'fax', 'cellulare'],
      generator: () => DummyData.phone()
    },
    
    // Address
    address: {
      patterns: ['address', 'street', 'addr', 'direccion', 'address.?1', 'address.?line.?1', 'indirizzo', 'via'],
      generator: () => DummyData.street()
    },
    address2: {
      patterns: ['address.?2', 'apt', 'suite', 'unit', 'address.?line.?2', 'interno'],
      generator: () => `Apt ${DummyData.randomInt(1, 999)}`
    },
    city: {
      patterns: ['city', 'town', 'ciudad', 'locality', 'citta', 'città', 'comune'],
      generator: () => DummyData.city()
    },
    state: {
      patterns: ['state', 'province', 'region', 'estado', 'provincia', 'regione'],
      generator: () => DummyData.state()
    },
    zip: {
      patterns: ['zip', 'postal', 'postcode', 'codigo.?postal', 'cap'],
      generator: () => DummyData.zip()
    },
    country: {
      patterns: ['country', 'nation', 'pais', 'nazione', 'paese'],
      generator: () => 'Italia'
    },
    
    // Account
    username: {
      patterns: ['user.?name', 'login', 'user.?id', 'account', 'usuario', 'nickname', 'handle', 'utente'],
      generator: () => DummyData.username()
    },
    password: {
      patterns: ['pass', 'pwd', 'contrase', 'password'],
      generator: () => DummyData.password()
    },
    
    // Dates
    birthDate: {
      patterns: ['birth.?date', 'dob', 'date.?of.?birth', 'birthday', 'fecha.?nacimiento', 'data.?nascita'],
      generator: () => DummyData.birthDate()
    },
    deliveryDate: {
      patterns: ['delivery', 'consegna', 'data.?consegna', 'ship.?date', 'spedizione'],
      generator: () => {
        const future = new Date();
        future.setDate(future.getDate() + DummyData.randomInt(7, 30));
        return future.toISOString().split('T')[0];
      }
    },
    birthYear: {
      patterns: ['birth.?year', 'year.?of.?birth', 'dob.?year', 'anno.?nascita'],
      generator: () => DummyData.birthYear()
    },
    birthMonth: {
      patterns: ['birth.?month', 'month.?of.?birth', 'dob.?month', 'mese.?nascita'],
      generator: () => DummyData.birthMonth()
    },
    birthDay: {
      patterns: ['birth.?day', 'day.?of.?birth', 'dob.?day', 'giorno.?nascita'],
      generator: () => DummyData.birthDay()
    },
    
    // Company / Business
    company: {
      patterns: ['company', 'organization', 'org', 'business', 'employer', 'empresa', 'azienda', 'ditta', 'societa'],
      generator: () => DummyData.company()
    },
    jobTitle: {
      patterns: ['job', 'title', 'position', 'occupation', 'role', 'cargo', 'puesto', 'ruolo', 'mansione'],
      generator: () => DummyData.jobTitle()
    },
    
    // Order / Commessa
    orderNumber: {
      patterns: ['order', 'commessa', 'ordine', 'order.?num', 'order.?id', 'numero.?ordine'],
      generator: () => `ORD-${new Date().getFullYear()}-${String(DummyData.randomInt(1, 999)).padStart(3, '0')}`
    },
    
    // Seller / Venditore
    seller: {
      patterns: ['seller', 'sales', 'venditore', 'commerciale', 'agente'],
      generator: () => DummyData.fullName()
    },
    
    // Price
    price: {
      patterns: ['price', 'prezzo', 'costo', 'importo', 'sell.?price', 'amount', 'totale', 'valore'],
      generator: () => String(DummyData.randomInt(1000, 50000))
    },
    
    // Description
    description: {
      patterns: ['descrizione', 'description', 'desc$', 'dettagli', 'details'],
      generator: () => 'Test commessa - Prodotto di esempio'
    },
    
    // Web
    website: {
      patterns: ['website', 'url', 'homepage', 'site', 'web', 'sito'],
      generator: () => DummyData.website()
    },
    
    // Financial
    creditCard: {
      patterns: ['card.?number', 'cc.?num', 'credit.?card', 'card.?no', 'carta.?credito'],
      generator: () => DummyData.creditCard()
    },
    cvv: {
      patterns: ['cvv', 'cvc', 'security.?code', 'card.?code'],
      generator: () => DummyData.cvv()
    },
    expMonth: {
      patterns: ['exp.?month', 'card.?month', 'cc.?month'],
      generator: () => DummyData.expMonth()
    },
    expYear: {
      patterns: ['exp.?year', 'card.?year', 'cc.?year'],
      generator: () => DummyData.expYear()
    },
    
    // Misc
    age: {
      patterns: ['^age$', 'edad', 'eta'],
      generator: () => DummyData.age()
    },
    ssn: {
      patterns: ['ssn', 'social.?security', 'national.?id', 'codice.?fiscale'],
      generator: () => DummyData.ssn()
    },
    
    // Text areas
    message: {
      patterns: ['message', 'comment', 'bio', 'about', 'notes', 'feedback', 'inquiry', 'messaggio', 'commento', 'nota'],
      generator: () => DummyData.paragraph()
    }
  };

  // ============================================
  // FIELD DETECTION
  // ============================================
  function getFieldIdentifiers(element) {
    const identifiers = [];
    
    // Get various attributes
    const attrs = ['id', 'name', 'class', 'placeholder', 'aria-label', 'data-field', 'autocomplete'];
    attrs.forEach(attr => {
      const value = element.getAttribute(attr);
      if (value) identifiers.push(value.toLowerCase());
    });
    
    // Get associated label text
    const id = element.id;
    if (id) {
      const label = document.querySelector(`label[for="${id}"]`);
      if (label) identifiers.push(label.textContent.toLowerCase());
    }
    
    // Get parent label text
    const parentLabel = element.closest('label');
    if (parentLabel) {
      identifiers.push(parentLabel.textContent.toLowerCase());
    }
    
    // Get nearby label (previous sibling or parent's previous sibling)
    const prev = element.previousElementSibling;
    if (prev && prev.tagName === 'LABEL') {
      identifiers.push(prev.textContent.toLowerCase());
    }
    
    return identifiers.join(' ');
  }

  function detectFieldType(element) {
    const inputType = element.type?.toLowerCase() || '';
    const identifiers = getFieldIdentifiers(element);
    const elementName = element.name || element.id || 'unnamed';
    
    // FIRST: Check HTML5 input types - these are definitive
    if (inputType === 'email') {
      //console.log(`[AutoFill] ${elementName} detected as: email (by type)`);
      return 'email';
    }
    if (inputType === 'tel') {
      //console.log(`[AutoFill] ${elementName} detected as: phone (by type)`);
      return 'phone';
    }
    if (inputType === 'url') {
      //console.log(`[AutoFill] ${elementName} detected as: website (by type)`);
      return 'website';
    }
    if (inputType === 'date') {
      //console.log(`[AutoFill] ${elementName} detected as: date (by type)`);
      return 'dateInput'; // Special type for date inputs
    }
    if (inputType === 'number') {
      //console.log(`[AutoFill] ${elementName} detected as: number (by type)`);
      return 'numberInput'; // Special type for number inputs
    }
    
    // SECOND: Check patterns for text inputs only
    if (inputType === 'text' || inputType === '' || element.tagName === 'TEXTAREA') {
      for (const [fieldType, config] of Object.entries(fieldPatterns)) {
        for (const pattern of config.patterns) {
          const regex = new RegExp(pattern, 'i');
          if (regex.test(identifiers)) {
            //console.log(`[AutoFill] ${elementName} detected as: ${fieldType} (pattern: ${pattern}, identifiers: ${identifiers.substring(0, 50)})`);
            return fieldType;
          }
        }
      }
    }
    
    //console.log(`[AutoFill] ${elementName} not detected (type: ${inputType}, identifiers: ${identifiers.substring(0, 50)})`);
    return null;
  }

  // ============================================
  // FORM FILLING
  // ============================================
  function setInputValue(element, value) {
    // Focus the element
    element.focus();
    
    // For React compatibility, use native setter
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype, 'value'
    )?.set;
    
    if (nativeInputValueSetter) {
      nativeInputValueSetter.call(element, value);
    }
    
    // Also set directly
    element.value = value;
    
    // Trigger events to notify frameworks (React, Vue, Angular, etc.)
    element.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
    element.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
    element.dispatchEvent(new Event('blur', { bubbles: true, cancelable: true }));
    
    //console.log(`[AutoFill] Field filled: ${element.name || element.id || element.type || 'unnamed'} = ${value}`);
  }

  function fillSelect(element) {
    const options = element.options;
    if (!options || options.length === 0) return;
    
    // Find the first valid option (skip placeholder which is usually index 0 with empty value)
    let targetIndex = -1;
    
    for (let i = 0; i < options.length; i++) {
      const opt = options[i];
      // Skip disabled options
      if (opt.disabled) continue;
      // Skip placeholder options (empty value, or text like "Select...", "Choose...")
      if (i === 0 && (opt.value === '' || /^(select|choose|pick|--)/i.test(opt.text))) continue;
      
      // Found a valid option
      targetIndex = i;
      break;
    }
    
    // If no valid option found, just pick index 1 if it exists
    if (targetIndex === -1 && options.length > 1) {
      targetIndex = 1;
    }
    
    // If still no valid option, pick index 0
    if (targetIndex === -1) {
      targetIndex = 0;
    }
    
    // Set the value
    element.selectedIndex = targetIndex;
    element.value = options[targetIndex].value;
    
    // Trigger all necessary events
    element.dispatchEvent(new Event('focus', { bubbles: true }));
    element.dispatchEvent(new Event('input', { bubbles: true }));
    element.dispatchEvent(new Event('change', { bubbles: true }));
    element.dispatchEvent(new Event('blur', { bubbles: true }));
    
    // Also try with InputEvent for modern frameworks
    try {
      element.dispatchEvent(new InputEvent('input', { bubbles: true, cancelable: true }));
    } catch(e) {}
    
    //console.log(`[AutoFill] Select filled: ${element.name || element.id || 'unnamed'} = "${options[targetIndex].text}" (${options[targetIndex].value})`);
  }

  function fillCheckboxOrRadio(element) {
    // For checkboxes, randomly check some
    if (element.type === 'checkbox') {
      element.checked = Math.random() > 0.5;
    }
    // For radio buttons, select one from the group
    else if (element.type === 'radio') {
      const name = element.name;
      if (name) {
        const group = document.querySelectorAll(`input[type="radio"][name="${name}"]`);
        const randomIndex = DummyData.randomInt(0, group.length - 1);
        group[randomIndex].checked = true;
        group[randomIndex].dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }

  function fillForm() {
    const filledFields = [];
    const skippedFields = [];
    
    // ========================================
    // HANDLE CUSTOM REACT/SHADCN-UI COMPONENTS
    // ========================================
    
    // 1. Handle custom Select components (shadcn/ui, Radix UI)
    // These render as buttons with role="combobox" or data-slot="select-trigger"
    const comboboxSelects = document.querySelectorAll('[role="combobox"]');
    const radixSelects = document.querySelectorAll('[data-slot="select-trigger"]');
    const customSelects = [...comboboxSelects, ...radixSelects];
    let selectDelay = 0;

    customSelects.forEach(trigger => {
      try {
        //console.log(`[AutoFill] Found select trigger:`, trigger);

        // Stagger clicks to avoid conflicts
        setTimeout(() => {
          // Click to open the dropdown
          trigger.click();
          //console.log(`[AutoFill] Clicked select trigger`);

          // Wait a bit for the dropdown to render, then select first option
          setTimeout(() => {
            // Find the dropdown content (try multiple selectors)
            // Search in both document and body to catch portals
            let listbox = document.querySelector('[role="listbox"]');
            if (!listbox) {
              listbox = document.querySelector('[role="menu"]');
            }
            if (!listbox) {
              listbox = document.querySelector('[data-slot="select-content"]');
            }
            if (!listbox) {
              listbox = document.querySelector('[data-radix-select-content]');
            }
            if (!listbox) {
              listbox = document.querySelector('[data-radix-popper-content-wrapper]');
            }
            // Also try searching in all shadow roots and iframes
            if (!listbox) {
              const allElements = document.querySelectorAll('*');
              for (const el of allElements) {
                if (el.getAttribute('data-radix-popper-content-wrapper') !== null ||
                    el.getAttribute('role') === 'listbox' ||
                    el.getAttribute('data-slot') === 'select-content') {
                  listbox = el;
                  break;
                }
              }
            }

            //console.log(`[AutoFill] Found listbox:`, listbox);

            if (listbox) {
              // Find all options (try multiple selectors)
              let options = listbox.querySelectorAll('[role="option"]');
              if (options.length === 0) {
                options = listbox.querySelectorAll('[role="menuitem"]');
              }
              if (options.length === 0) {
                options = listbox.querySelectorAll('[data-slot="select-item"]');
              }
              if (options.length === 0) {
                options = listbox.querySelectorAll('[data-value]');
              }
              if (options.length === 0) {
                // Try finding direct children
                options = listbox.querySelectorAll('[data-radix-select-item]');
              }

              //console.log(`[AutoFill] Found ${options.length} options`);

              if (options.length > 0) {
                // Skip the first option if it's a placeholder
                let targetOption = options[0];
                if (options.length > 1 &&
                    (targetOption.textContent.toLowerCase().includes('select') ||
                     targetOption.textContent === '' ||
                     targetOption.getAttribute('data-disabled') === 'true')) {
                  targetOption = options[1];
                }

                // Click the option
                targetOption.click();
                //console.log(`[AutoFill] Custom Select filled: ${trigger.getAttribute('name') || trigger.id || 'unnamed'} = "${targetOption.textContent}"`);
              } else {
                //console.log(`[AutoFill] No options found for select`);
              }
            } else {
              //console.log(`[AutoFill] No listbox found for select`);
            }
          }, 300);
        }, selectDelay);

        selectDelay += 400; // Stagger each select by 400ms
        filledFields.push({ element: trigger, type: 'custom-select' });
      } catch (e) {
        //console.log('[AutoFill] Error filling custom select:', e);
      }
    });
    
    // 2. Handle Radix UI Sliders (custom slider components)
    // First, try to find sliders with hidden inputs (preferred method)
    const hiddenSliderInputs = document.querySelectorAll('input[type="number"][data-slider-hidden-input]');
    //console.log(`[AutoFill] Found ${hiddenSliderInputs.length} sliders with hidden inputs`);

    hiddenSliderInputs.forEach(hiddenInput => {
      try {
        const min = parseFloat(hiddenInput.getAttribute('min') || '0');
        const max = parseFloat(hiddenInput.getAttribute('max') || '100');
        const name = hiddenInput.getAttribute('name') || hiddenInput.getAttribute('id') || 'unnamed';

        // Generate random value within range
        let targetValue = DummyData.randomInt(Math.ceil(min), Math.floor(max));

        //console.log(`[AutoFill] Filling slider via hidden input: ${name} = ${targetValue} (range: ${min}-${max})`);

        // Set the value and trigger change event
        hiddenInput.value = String(targetValue);
        hiddenInput.dispatchEvent(new Event('change', { bubbles: true }));
        hiddenInput.dispatchEvent(new Event('input', { bubbles: true }));

        filledFields.push({ element: hiddenInput, type: 'slider-hidden', value: targetValue });
      } catch (e) {
        //console.log('[AutoFill] Error filling slider via hidden input:', e);
      }
    });

    // Then handle sliders without hidden inputs (fallback to mouse events)
    const radixSlidersByAttribute = document.querySelectorAll('[data-radix-slider-root]');
    const radixSlidersBySlot = document.querySelectorAll('[data-slot="slider"]');
    const radixSliders = [...radixSlidersByAttribute, ...radixSlidersBySlot];

    // Filter out sliders that already have hidden inputs
    const slidersWithoutHiddenInputs = Array.from(radixSliders).filter(slider => {
      const parent = slider.closest('div');
      return !parent || !parent.querySelector('input[type="number"][data-slider-hidden-input]');
    });

    //console.log(`[AutoFill] Found ${radixSliders.length} Radix sliders (${radixSlidersByAttribute.length} by data-radix, ${radixSlidersBySlot.length} by data-slot), ${slidersWithoutHiddenInputs.length} without hidden inputs`);

    slidersWithoutHiddenInputs.forEach(sliderRoot => {
      try {
        //console.log(`[AutoFill] Processing Radix slider (fallback method):`, sliderRoot);

        const name = sliderRoot.getAttribute('name') || sliderRoot.getAttribute('id') || 'unnamed';

        // Find the thumb element first (we need it to get min/max/step)
        const thumb = sliderRoot.querySelector('[data-radix-slider-thumb]') ||
                      sliderRoot.querySelector('[data-slot="slider-thumb"]') ||
                      sliderRoot.querySelector('[role="slider"]');

        //console.log(`[AutoFill] Found slider thumb:`, thumb);

        if (thumb) {
          // Get min, max, step from thumb's ARIA attributes (this is where Radix puts them)
          const min = parseFloat(thumb.getAttribute('aria-valuemin') || '0');
          const max = parseFloat(thumb.getAttribute('aria-valuemax') || '100');
          const step = parseFloat(thumb.getAttribute('aria-step') || thumb.getAttribute('step') || '1');
          const currentValue = parseFloat(thumb.getAttribute('aria-valuenow') || min);

          //console.log(`[AutoFill] Slider ${name}: min=${min}, max=${max}, step=${step}, current=${currentValue}`);

          // Generate random value
          let targetValue = DummyData.randomInt(Math.ceil(min), Math.floor(max));
          if (step > 1) {
            targetValue = Math.round((targetValue - min) / step) * step + min;
            targetValue = Math.min(targetValue, max);
          }

          //console.log(`[AutoFill] Target value: ${targetValue}`);

          // Find the slider track (the clickable area)
          const track = sliderRoot.querySelector('[data-radix-slider-track]') ||
                       sliderRoot.querySelector('[data-slot="slider-track"]');

          if (track) {
            const trackRect = track.getBoundingClientRect();

            // Calculate target position as percentage
            const percentage = (targetValue - min) / (max - min);
            const targetX = trackRect.left + (trackRect.width * percentage);
            const centerY = trackRect.top + (trackRect.height / 2);

            //console.log(`[AutoFill] Clicking track at position: ${targetX}, ${centerY} (${percentage * 100}%)`);

            // Simply click on the track at the target position
            // This is the most reliable way - simulates a user clicking directly on the track
            track.dispatchEvent(new MouseEvent('mousedown', {
              bubbles: true,
              cancelable: true,
              clientX: targetX,
              clientY: centerY,
              button: 0
            }));

            setTimeout(() => {
              track.dispatchEvent(new MouseEvent('mouseup', {
                bubbles: true,
                cancelable: true,
                clientX: targetX,
                clientY: centerY,
                button: 0
              }));

              track.dispatchEvent(new MouseEvent('click', {
                bubbles: true,
                cancelable: true,
                clientX: targetX,
                clientY: centerY,
                button: 0
              }));

              //console.log(`[AutoFill] Radix Slider filled: ${name} = ${targetValue}`);
            }, 50);
          } else {
            //console.log(`[AutoFill] No track found for slider ${name}`);
          }

          filledFields.push({ element: sliderRoot, type: 'radix-slider', value: targetValue });
        } else {
          //console.log(`[AutoFill] No thumb found for slider ${name}`);
        }
      } catch (e) {
        //console.log('[AutoFill] Error filling Radix slider:', e);
      }
    });

    // ========================================
    // HANDLE NATIVE HTML ELEMENTS
    // ========================================

    // Find all form inputs
    const inputs = document.querySelectorAll('input, textarea, select');
    const processedRadioGroups = new Set();
    
    inputs.forEach(element => {
      // Skip hidden, disabled, or readonly fields
      if (element.type === 'hidden' || element.disabled || element.readOnly) {
        return;
      }
      
      // Skip submit, button, image, file inputs
      if (['submit', 'button', 'image', 'file', 'reset'].includes(element.type)) {
        return;
      }
      
      // Handle select elements
      if (element.tagName === 'SELECT') {
        fillSelect(element);
        filledFields.push({ element, type: 'select' });
        return;
      }
      
      // Handle checkboxes and radio buttons
      if (element.type === 'checkbox' || element.type === 'radio') {
        if (element.type === 'radio') {
          const groupName = element.name;
          if (processedRadioGroups.has(groupName)) return;
          processedRadioGroups.add(groupName);
        }
        fillCheckboxOrRadio(element);
        filledFields.push({ element, type: element.type });
        return;
      }
      
      // Detect field type and fill
      const fieldType = detectFieldType(element);

      // Handle number inputs FIRST before pattern matching
      // This includes both type="number" and custom numeric inputs (like InputNumber component with data-slot="input")
      const isNumericField = element.type === 'number' ||
                            (element.getAttribute('data-slot') === 'input' &&
                             (fieldType === 'price' || fieldType === 'number' ||
                              element.name?.toLowerCase().includes('price') ||
                              element.name?.toLowerCase().includes('cost') ||
                              element.id?.toLowerCase().includes('price') ||
                              element.id?.toLowerCase().includes('cost')));

      if (isNumericField) {
        const min = element.min !== '' ? parseFloat(element.min) : 1;
        const max = element.max !== '' ? parseFloat(element.max) : 100000;
        const step = element.step !== '' && element.step !== 'any' ? parseFloat(element.step) : 1;

        let value = DummyData.randomInt(Math.ceil(min), Math.floor(max));
        if (step > 1) {
          value = Math.round((value - min) / step) * step + min;
          value = Math.min(value, max);
        }

        element.focus();
        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        if (nativeSetter) {
          nativeSetter.call(element, value);
        }
        element.value = value.toString();
        element.dispatchEvent(new Event('input', { bubbles: true }));
        element.dispatchEvent(new Event('change', { bubbles: true }));
        element.dispatchEvent(new Event('blur', { bubbles: true }));

        //console.log(`[AutoFill] Number input filled: ${element.name || element.id || 'unnamed'} = ${value}`);
        filledFields.push({ element, type: 'number', value });
        return;
      }

      // Handle special input types first
      if (fieldType === 'dateInput') {
        // Generate future date for date inputs
        const future = new Date();
        future.setDate(future.getDate() + DummyData.randomInt(7, 30));
        const value = future.toISOString().split('T')[0];
        
        element.focus();
        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        if (nativeSetter) {
          nativeSetter.call(element, value);
        }
        element.value = value;
        element.dispatchEvent(new Event('input', { bubbles: true }));
        element.dispatchEvent(new Event('change', { bubbles: true }));
        
        //console.log(`[AutoFill] Date filled: ${element.name || element.id} = ${value}`);
        filledFields.push({ element, type: 'date', value });
        return;
      }
      
      if (fieldType === 'numberInput') {
        // Handle number inputs with min/max/step
        const min = element.min !== '' ? parseFloat(element.min) : 1;
        const max = element.max !== '' ? parseFloat(element.max) : 10000;
        const step = element.step !== '' && element.step !== 'any' ? parseFloat(element.step) : 1;
        
        let value = DummyData.randomInt(Math.ceil(min), Math.floor(max));
        if (step > 1) {
          value = Math.round((value - min) / step) * step + min;
          value = Math.min(value, max);
        }
        
        element.focus();
        const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
        if (nativeSetter) {
          nativeSetter.call(element, value);
        }
        element.value = value;
        element.dispatchEvent(new Event('input', { bubbles: true }));
        element.dispatchEvent(new Event('change', { bubbles: true }));
        
        //console.log(`[AutoFill] Number filled: ${element.name || element.id} = ${value}`);
        filledFields.push({ element, type: 'number', value });
        return;
      }
      
      // Handle pattern-matched fields
      if (fieldType && fieldPatterns[fieldType]) {
        const value = fieldPatterns[fieldType].generator();
        setInputValue(element, value);
        filledFields.push({ element, type: fieldType, value });
      } else {
        // Fill with generic text for unrecognized text fields
        if (element.tagName === 'TEXTAREA') {
          setInputValue(element, DummyData.paragraph());
          filledFields.push({ element, type: 'textarea', value: 'paragraph' });
        } else if (element.type === 'range') {
          // Handle range sliders (including custom Radix UI sliders)
          const min = parseFloat(element.min) || 0;
          const max = parseFloat(element.max) || 100;
          const step = parseFloat(element.step) || 1;

          // Generate value respecting step
          let value = DummyData.randomInt(Math.ceil(min), Math.floor(max));
          if (step > 1) {
            value = Math.round((value - min) / step) * step + min;
            value = Math.min(value, max);
          }

          // Try to find the Radix UI slider thumb
          const sliderThumb = element.closest('[data-radix-slider-root]')?.querySelector('[data-radix-slider-thumb]');

          if (sliderThumb) {
            // For Radix UI sliders, we need to trigger pointer events
            element.focus();
            const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
            if (nativeSetter) {
              nativeSetter.call(element, value);
            }
            element.value = value;

            // Trigger all events including pointer events
            element.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
            element.dispatchEvent(new Event('input', { bubbles: true }));
            element.dispatchEvent(new Event('change', { bubbles: true }));
            element.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }));
            element.dispatchEvent(new Event('blur', { bubbles: true }));

            //console.log(`[AutoFill] Radix Slider filled: ${element.name || element.id || 'unnamed'} = ${value}`);
          } else {
            // Standard range input
            setInputValue(element, String(value));
          }

          filledFields.push({ element, type: 'range', value });
        } else if (element.type === 'date') {
          // Handle date inputs - generate future date
          const future = new Date();
          future.setDate(future.getDate() + DummyData.randomInt(7, 30));
          const value = future.toISOString().split('T')[0];
          
          // Use native setter for React
          element.focus();
          const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
          if (nativeSetter) {
            nativeSetter.call(element, value);
          } else {
            element.value = value;
          }
          element.dispatchEvent(new Event('input', { bubbles: true }));
          element.dispatchEvent(new Event('change', { bubbles: true }));
          
          //console.log(`[AutoFill] Date filled: ${element.name || element.id || 'unnamed'} = ${value}`);
          filledFields.push({ element, type: 'date', value });
        } else if (element.type === 'color') {
          // Handle color pickers
          const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
          setInputValue(element, randomColor);
          filledFields.push({ element, type: 'color', value: randomColor });
        } else if (element.type === 'time') {
          // Handle time inputs
          const hours = String(DummyData.randomInt(0, 23)).padStart(2, '0');
          const minutes = String(DummyData.randomInt(0, 59)).padStart(2, '0');
          setInputValue(element, `${hours}:${minutes}`);
          filledFields.push({ element, type: 'time' });
        } else if (element.type === 'datetime-local') {
          // Handle datetime inputs
          const date = DummyData.birthDate();
          const hours = String(DummyData.randomInt(0, 23)).padStart(2, '0');
          const minutes = String(DummyData.randomInt(0, 59)).padStart(2, '0');
          setInputValue(element, `${date}T${hours}:${minutes}`);
          filledFields.push({ element, type: 'datetime-local' });
        } else if (element.type === 'month') {
          // Handle month inputs
          const year = DummyData.randomInt(2020, 2025);
          const month = String(DummyData.randomInt(1, 12)).padStart(2, '0');
          setInputValue(element, `${year}-${month}`);
          filledFields.push({ element, type: 'month' });
        } else if (element.type === 'week') {
          // Handle week inputs
          const year = DummyData.randomInt(2020, 2025);
          const week = String(DummyData.randomInt(1, 52)).padStart(2, '0');
          setInputValue(element, `${year}-W${week}`);
          filledFields.push({ element, type: 'week' });
        } else if (element.type === 'text' || element.type === '') {
          setInputValue(element, DummyData.sentence());
          filledFields.push({ element, type: 'generic-text' });
        } else {
          skippedFields.push(element);
        }
      }
    });
    
    return { filled: filledFields.length, skipped: skippedFields.length };
  }

  // ============================================
  // MESSAGE HANDLING
  // ============================================
  // Listen for messages from popup
  if (typeof browser !== 'undefined') {
    // Firefox
    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'fillForm') {
        const result = fillForm();
        sendResponse(result);
      }
      return true;
    });
  } else if (typeof chrome !== 'undefined') {
    // Chrome/Edge
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'fillForm') {
        const result = fillForm();
        sendResponse(result);
      }
      return true;
    });
  }

  // Expose for direct console testing
  window.autoFormFiller = {
    fill: fillForm,
    DummyData: DummyData
  };

  //console.log('🔧 Auto Form Filler loaded. Use window.autoFormFiller.fill() to fill forms.');
})();
