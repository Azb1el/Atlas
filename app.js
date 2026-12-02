// =========================================================================
    // CENTRAL APPLICATION STATE
    // =========================================================================
    const appState = {
      currentView: 'projects', // 'projects' | 'templates' | 'editor' | 'export' | 'runs' | 'docs'
      activeProjectId: 'sto-bot',
      bottomTab: 'emulator', // 'logs' | 'emulator' | 'variables'
      zoom: 1,
      selectedNodeId: 'vk-notify',
      simActiveNodeId: null,
      templateCategory: 'all',
      templatePlatform: 'all',
      previewTemplateId: null,
      exportTab: 'bot_handlers.py',
      framework: 'aiogram_vk',
      includeDocker: true,
      includeReqs: true,
      includeEnv: true,
      includeReadme: false,

      projects: [
        {
          id: 'sto-bot',
          title: 'Бот приёма заявок СТО',
          description: 'Сбор обращений и первичная квалификация клиентов',
          platforms: ['Telegram', 'ВКонтакте'],
          status: 'Активен',
          updatedLabel: 'Изменён сегодня',
          nodesCount: 18,
          platformsCountLabel: '2 платформы',
          iconType: 'chat',
        },
        {
          id: 'shop-funnel',
          title: 'Автоворонка и FAQ магазина',
          description: 'Ответы на частые вопросы и обработка заказов',
          platforms: ['ВКонтакте'],
          status: 'Черновик',
          updatedLabel: 'Изменён 18.11.2026',
          nodesCount: 11,
          platformsCountLabel: '1 платформа',
          iconType: 'doc',
        },
        {
          id: 'order-notify',
          title: 'Уведомления о статусе заказа',
          description: 'Автоматические сообщения клиенту об изменениях',
          platforms: ['Telegram'],
          status: 'Активен',
          updatedLabel: 'Изменён 14.11.2026',
          nodesCount: 9,
          platformsCountLabel: '1 платформа',
          iconType: 'bell',
        },
        {
          id: 'quiz-survey',
          title: 'Квиз-опросник клиентов',
          description: 'Сбор ответов и сегментация обращений',
          platforms: ['Telegram', 'ВКонтакте'],
          status: 'Остановлен',
          updatedLabel: 'Изменён 09.11.2026',
          nodesCount: 14,
          platformsCountLabel: '2 платформы',
          iconType: 'quiz',
        },
      ],

      templates: [
        {
          id: 'tpl-leads',
          title: 'Приём заявок и лидов',
          category: 'leads',
          categoryLabel: 'Приём заявок',
          platformLabel: 'Telegram + VK',
          level: 'Начальный уровень',
          badge: 'Популярный',
          badgeStyle: 'bg-[#EEF4FF] text-[#2F6FED]',
          nodesCount: 8,
          description: 'Приветствие, сбор контактов, уточнение запроса и передача заявки менеджеру.',
          stripNodes: [
            { label: 'Старт', dot: 'bg-sky-500' },
            { label: 'Сообщение', dot: 'bg-emerald-500' },
            { label: 'Условие', dot: 'bg-purple-500' },
          ],
        },
        {
          id: 'tpl-faq',
          title: 'FAQ и поддержка',
          category: 'faq',
          categoryLabel: 'FAQ и поддержка',
          platformLabel: 'ВКонтакте',
          level: 'Начальный уровень',
          badge: '7 блоков',
          badgeStyle: 'bg-slate-100 text-[#475569]',
          nodesCount: 7,
          description: 'Автоматические ответы на типовые вопросы с переходом к оператору.',
          stripNodes: [
            { label: 'Вопрос', dot: 'bg-blue-500' },
            { label: 'Switch', dot: 'bg-purple-500' },
            { label: 'Ответ', dot: 'bg-emerald-500' },
          ],
        },
        {
          id: 'tpl-broadcast',
          title: 'Рассылка и воронка',
          category: 'broadcast',
          categoryLabel: 'Рассылки',
          platformLabel: 'Telegram',
          level: 'Средний уровень',
          badge: '9 блоков',
          badgeStyle: 'bg-slate-100 text-[#475569]',
          nodesCount: 9,
          description: 'Последовательные сообщения, задержки между шагами и сегментация аудитории.',
          stripNodes: [
            { label: 'Триггер', dot: 'bg-sky-500' },
            { label: 'Delay', dot: 'bg-amber-500' },
            { label: 'Рассылка', dot: 'bg-emerald-500' },
          ],
        },
        {
          id: 'tpl-booking',
          title: 'Запись на услугу',
          category: 'booking',
          categoryLabel: 'Запись на услуги',
          platformLabel: 'Telegram + VK',
          level: 'Средний уровень',
          badge: '12 блоков',
          badgeStyle: 'bg-slate-100 text-[#475569]',
          nodesCount: 12,
          description: 'Выбор услуги и времени, получение контактов и подтверждение записи.',
          stripNodes: [
            { label: 'Старт', dot: 'bg-sky-500' },
            { label: 'Ввод', dot: 'bg-amber-500' },
            { label: 'Проверка', dot: 'bg-purple-500' },
          ],
        },
      ],

      paletteCategories: [
        {
          title: 'ТРИГГЕРЫ',
          count: 4,
          items: [
            { type: 'tg_trigger', name: 'Telegram', code: 'tg', color: 'text-sky-600 bg-sky-50' },
            { type: 'vk_trigger', name: 'VK', code: 'VK', color: 'text-indigo-600 bg-indigo-50' },
            { type: 'webhook', name: 'Webhook', code: '{}', color: 'text-slate-700 bg-slate-100' },
            { type: 'schedule', name: 'Расписание', code: '⏱', color: 'text-slate-700 bg-slate-100' },
          ],
        },
        {
          title: 'TELEGRAM',
          count: 3,
          items: [
            { type: 'tg_msg', name: 'Сообщение', code: '✉', color: 'text-sky-600 bg-sky-50' },
            { type: 'tg_photo', name: 'Фото', code: '🖼', color: 'text-sky-600 bg-sky-50' },
            { type: 'tg_kbd', name: 'Клавиатура', code: '⌨', color: 'text-sky-600 bg-sky-50' },
          ],
        },
        {
          title: 'ВКОНТАКТЕ',
          count: 3,
          items: [
            { type: 'vk_msg', name: 'Сообщение', code: '✉', color: 'text-indigo-600 bg-indigo-50' },
            { type: 'vk_btns', name: 'Кнопки', code: '::', color: 'text-indigo-600 bg-indigo-50' },
            { type: 'vk_attach', name: 'Вложения', code: '◎', color: 'text-indigo-600 bg-indigo-50' },
          ],
        },
        {
          title: 'ЛОГИКА',
          count: 3,
          items: [
            { type: 'condition', name: 'Условие', code: 'Y', color: 'text-purple-600 bg-purple-50' },
            { type: 'switch', name: 'Switch', code: '⇄', color: 'text-purple-600 bg-purple-50' },
            { type: 'delay', name: 'Delay / Loop', code: '◔', color: 'text-purple-600 bg-purple-50' },
          ],
        },
        {
          title: 'ДАННЫЕ',
          count: 2,
          items: [
            { type: 'variable', name: 'Переменная', code: '▤', color: 'text-emerald-600 bg-emerald-50' },
            { type: 'transform', name: 'Transform / JSON', code: '{ }', color: 'text-emerald-600 bg-emerald-50' },
          ],
        },
        {
          title: 'ИНТЕГРАЦИИ',
          count: 2,
          items: [
            { type: 'http', name: 'HTTP Request', code: '⇄', color: 'text-amber-600 bg-amber-50' },
            { type: 'code', name: 'Code', code: '</>', color: 'text-amber-600 bg-amber-50' },
          ],
        },
      ],

      canvasNodes: [
        {
          id: 'tg-trigger',
          title: 'Telegram Trigger',
          subtitle: 'Получение события',
          sectionLabel: 'Входящее сообщение',
          pillText: 'Команда /start',
          badge: '✈',
          badgeStyle: 'bg-sky-50 text-sky-600',
          x: 42,
          y: 175,
          message: 'Здравствуйте! Чем можем помочь?',
          keyboard: 'none',
          hasInput: false,
          hasOutput: true,
        },
        {
          id: 'condition-1',
          title: 'Condition',
          subtitle: 'Проверка условия',
          sectionLabel: 'Текст сообщения',
          pillText: 'equals  /start',
          badge: 'Y',
          badgeStyle: 'bg-purple-50 text-purple-600',
          x: 248,
          y: 130,
          message: 'equals /start',
          keyboard: 'none',
          hasInput: true,
          hasOutput: true,
          isCondition: true,
        },
        {
          id: 'tg-greeting',
          title: 'Telegram',
          subtitle: 'Отправить сообщение',
          sectionLabel: 'Приветствие',
          pillText: 'Здравствуйте! Чем можем помочь?',
          badge: '✈',
          badgeStyle: 'bg-sky-50 text-sky-600',
          x: 472,
          y: 42,
          message: 'Здравствуйте! Чем можем помочь?',
          keyboard: 'none',
          hasInput: true,
          hasOutput: false,
        },
        {
          id: 'vk-notify',
          title: 'VK',
          subtitle: 'Отправить сообщение',
          sectionLabel: 'Уведомление администратору',
          pillText: 'Новая заявка от пользователя',
          badge: 'VK',
          badgeStyle: 'bg-indigo-50 text-indigo-600 font-bold text-[10px]',
          x: 472,
          y: 235,
          message: 'Новая заявка от пользователя. Проверьте данные и свяжитесь с клиентом.',
          keyboard: 'none',
          hasInput: true,
          hasOutput: false,
        },
      ],

      connections: [
        { from: 'tg-trigger', to: 'condition-1' },
        { from: 'condition-1', to: 'tg-greeting', curveOffset: -38 },
        { from: 'condition-1', to: 'vk-notify', curveOffset: 38 },
      ],

      executionLogs: [
        { time: '13:38:27.373', level: 'Success', badge: 'bg-emerald-50 text-emerald-700', text: 'Telegram Trigger: событие /start получено', node: 'Telegram Trigger' },
        { time: '13:38:27.401', level: 'Success', badge: 'bg-emerald-50 text-emerald-700', text: 'Condition: условие выполнено (True)', node: 'Condition' },
        { time: '13:38:27.428', level: 'info', badge: 'bg-sky-50 text-sky-700', text: 'VK: подготовлено уведомление администратору', node: 'VK Send Message' },
      ],

      chatMessages: [
        { sender: 'bot', text: 'Здравствуйте! Чем можем помочь?' },
        { sender: 'user', text: 'Хочу записаться на диагностику' },
        { sender: 'bot', text: 'Отлично. Напишите, пожалуйста, марку и модель автомобиля.' },
      ],

      sessionState: {
        platform: 'telegram',
        user_id: 'demo_user_01',
        current_step: 'request_details',
      },
    };

    // Local demo persistence. Only non-secret UI data is stored in this browser.
    const ATLAS_STORAGE_KEY = 'atlas-pwa-state-v1';
    try {
      const saved = JSON.parse(localStorage.getItem(ATLAS_STORAGE_KEY) || 'null');
      if (saved && typeof saved === 'object') {
        [
          'currentView','activeProjectId','bottomTab','zoom','selectedNodeId',
          'projects','canvasNodes','connections','executionLogs','chatMessages',
          'sessionState','framework','includeDocker','includeReqs','includeEnv',
          'includeReadme','exportTab'
        ].forEach((key) => {
          if (Object.prototype.hasOwnProperty.call(saved, key)) appState[key] = saved[key];
        });
      }
    } catch (error) {
      console.warn('Не удалось восстановить локальное состояние Atlas', error);
    }
    let atlasSaveTimer = null;
    function persistAtlasState() {
      clearTimeout(atlasSaveTimer);
      atlasSaveTimer = setTimeout(() => {
        try {
          const snapshot = {};
          [
            'currentView','activeProjectId','bottomTab','zoom','selectedNodeId',
            'projects','canvasNodes','connections','executionLogs','chatMessages',
            'sessionState','framework','includeDocker','includeReqs','includeEnv',
            'includeReadme','exportTab'
          ].forEach((key) => snapshot[key] = appState[key]);
          localStorage.setItem(ATLAS_STORAGE_KEY, JSON.stringify(snapshot));
        } catch (error) {
          console.warn('Не удалось сохранить локальное состояние Atlas', error);
        }
      }, 80);
    }
    document.addEventListener('click', (event) => {
      if (event.target.closest('button')) persistAtlasState();
    });
    document.addEventListener('change', persistAtlasState);
    document.addEventListener('submit', persistAtlasState);
    window.addEventListener('pagehide', persistAtlasState);

    // =========================================================================
    // NAVIGATION & VIEW SWITCHING
    // =========================================================================
    function setMobileEditorTab(tab) {
      const workspace = document.getElementById('editor-workspace');
      if (!workspace) return;
      workspace.dataset.mobileTab = tab;
      document.querySelectorAll('[data-mobile-editor-tab]').forEach((button) => {
        const active = button.dataset.mobileEditorTab === tab;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }
    document.querySelectorAll('[data-mobile-editor-tab]').forEach((button) => {
      button.addEventListener('click', () => setMobileEditorTab(button.dataset.mobileEditorTab));
    });

    const VIEW_TITLES = {
      projects: 'Мои проекты',
      templates: 'Шаблоны ботов',
      editor: 'Бот приёма заявок СТО',
      export: 'Экспорт сценария',
      runs: 'Выполнения',
      docs: 'Документация',
    };

    function switchView(viewName) {
      appState.currentView = viewName;
      if (viewName === 'editor') setMobileEditorTab('canvas');

      document.querySelectorAll('.page-view').forEach((el) => el.classList.add('hidden'));
      const activeView = document.getElementById(`view-${viewName}`);
      if (activeView) activeView.classList.remove('hidden');

      document.getElementById('breadcrumb-current').textContent = VIEW_TITLES[viewName] || 'Мои проекты';

      // Highlight matching sidebar item (map 'editor' or 'export' cleanly)
      document.querySelectorAll('.nav-item').forEach((btn) => {
        const navKey = btn.getAttribute('data-nav');
        const isSelected = navKey === viewName;
        btn.classList.toggle('bg-[#EEF4FF]', isSelected);
        btn.classList.toggle('text-[#2F6FED]', isSelected);
        btn.classList.toggle('font-semibold', isSelected);
        btn.classList.toggle('text-[#64748B]', !isSelected);
        btn.classList.toggle('font-medium', !isSelected);
      });

      if (viewName === 'editor') {
        requestAnimationFrame(() => {
          renderCanvasNodes();
          renderConnections();
          renderMinimap();
          renderInspector();
          renderBottomPanels();
        });
      } else if (viewName === 'export') {
        renderExportPanel();
      } else if (viewName === 'templates') {
        renderTemplatesView();
      } else if (viewName === 'projects') {
        renderProjectsView();
      }
    }

    // =========================================================================
    // VIEW 1: МОИ ПРОЕКТЫ
    // =========================================================================
    function getProjectIconSvg(iconType) {
      if (iconType === 'doc') {
        return `<svg class="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`;
      }
      if (iconType === 'bell') {
        return `<svg class="w-4 h-4 text-sky-600" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V4a2 2 0 10-4 0v1.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>`;
      }
      if (iconType === 'quiz') {
        return `<svg class="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>`;
      }
      return `<svg class="w-4 h-4 text-[#2F6FED]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>`;
    }

    function getStatusBadgeClass(status) {
      if (status === 'Активен') return 'bg-emerald-50 text-emerald-700';
      if (status === 'Черновик') return 'bg-amber-50 text-amber-700';
      return 'bg-slate-100 text-slate-600';
    }

    function renderProjectsView() {
      const total = appState.projects.length;
      const totalNodes = appState.projects.reduce((acc, p) => acc + p.nodesCount, 0);

      document.getElementById('sidebar-projects-count').textContent = String(total);
      document.getElementById('kpi-total-projects').textContent = String(total).padStart(2, '0');
      document.getElementById('kpi-total-nodes').textContent = String(totalNodes);

      const q = document.getElementById('project-search-input').value.trim().toLowerCase();
      const platFilter = document.getElementById('filter-platform').value;
      const statusFilter = document.getElementById('filter-status').value;

      const filtered = appState.projects.filter((p) => {
        const matchesQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
        const matchesPlat = platFilter === 'all' || p.platforms.includes(platFilter);
        const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
        return matchesQ && matchesPlat && matchesStatus;
      });

      document.getElementById('projects-count-label').textContent =
        `${filtered.length} ${filtered.length === 1 ? 'проект' : filtered.length < 5 ? 'проекта' : 'проектов'}`;

      const grid = document.getElementById('projects-grid');
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full bg-white rounded-xl border border-[#E5E9F0] p-8 text-center text-[13px] text-[#64748B]">Проекты по заданным фильтрам не найдены.</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((proj) => {
          const platformBadges = proj.platforms
            .map((pl) =>
              pl === 'Telegram'
                ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 text-[11px] font-medium">✈ Telegram</span>`
                : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-[11px] font-bold">VK <span class="font-medium">ВКонтакте</span></span>`
            )
            .join('');

          return `
            <article class="bg-white rounded-xl border border-[#E5E9F0] shadow-card p-5 flex flex-col justify-between gap-4">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-lg bg-[#F4F7FC] border border-[#E5E9F0] flex items-center justify-center shrink-0 mt-0.5">
                    ${getProjectIconSvg(proj.iconType)}
                  </div>
                  <div class="min-w-0">
                    <h3 class="text-[14px] font-bold text-[#0F172A] truncate">${proj.title}</h3>
                    <p class="text-[12px] text-[#64748B] mt-0.5 line-clamp-1">${proj.description}</p>
                    <div class="flex flex-wrap items-center gap-1.5 mt-2.5">${platformBadges}</div>
                  </div>
                </div>

                <span class="px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 ${getStatusBadgeClass(proj.status)}">
                  ● ${proj.status}
                </span>
              </div>

              <div class="flex flex-wrap items-center gap-4 text-[11px] text-[#94A3B8] pt-1">
                <span>🕒 ${proj.updatedLabel}</span>
                <span>❖ ${proj.nodesCount} нодов</span>
                <span>↗ ${proj.platformsCountLabel}</span>
              </div>

              <div class="grid grid-cols-[1fr_1fr_auto] gap-2 pt-2 border-t border-[#F1F5F9]">
                <button
                  type="button"
                  data-open-canvas="${proj.id}"
                  class="open-canvas-btn h-8.5 px-3 rounded-lg bg-[#EEF4FF] hover:bg-[#DCE8FF] text-[#2F6FED] text-[12px] font-semibold transition-colors"
                >
                  Открыть холст
                </button>
                <button
                  type="button"
                  data-export-py="${proj.id}"
                  class="export-py-btn h-8.5 px-3 rounded-lg bg-white hover:bg-[#F8FAFC] border border-[#E5E9F0] text-[#334155] text-[12px] font-medium transition-colors"
                >
                  Экспорт .py
                </button>
                <button
                  type="button"
                  data-delete-proj="${proj.id}"
                  class="delete-proj-btn h-8.5 px-3 rounded-lg bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 text-[12px] font-medium transition-colors"
                >
                  Удалить
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('.open-canvas-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-open-canvas');
          const found = appState.projects.find((p) => p.id === id);
          appState.activeProjectId = id;
          if (found) document.getElementById('editor-project-title').textContent = found.title;
          switchView('editor');
        });
      });

      grid.querySelectorAll('.export-py-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          switchView('export');
        });
      });

      grid.querySelectorAll('.delete-proj-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-delete-proj');
          const project = appState.projects.find((p) => p.id === id);
          if (!project || !confirm(`Удалить проект «${project.title}»? Это действие нельзя отменить.`)) return;
          appState.projects = appState.projects.filter((p) => p.id !== id);
          if (appState.activeProjectId === id) appState.activeProjectId = appState.projects[0]?.id || null;
          renderProjectsView();
          persistAtlasState();
          showToast('Проект удалён из рабочей области');
        });
      });
    }

    // =========================================================================
    // VIEW 2: ШАБЛОНЫ БОТОВ
    // =========================================================================
    const TEMPLATE_CATEGORIES = [
      { key: 'all', label: 'Все шаблоны', count: 4 },
      { key: 'leads', label: 'Приём заявок', count: 1 },
      { key: 'faq', label: 'FAQ и поддержка', count: 1 },
      { key: 'broadcast', label: 'Рассылки', count: 1 },
      { key: 'booking', label: 'Запись на услуги', count: 1 },
    ];

    const TEMPLATE_PLATFORMS = ['Telegram', 'ВКонтакте', 'Telegram + VK'];

    function renderTemplatesView() {
      const catList = document.getElementById('template-categories-list');
      catList.innerHTML = TEMPLATE_CATEGORIES.map((c) => {
        const active = appState.templateCategory === c.key;
        return `
          <button
            type="button"
            data-tpl-cat="${c.key}"
            class="tpl-cat-btn w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition-colors ${
              active ? 'bg-[#EEF4FF] text-[#2F6FED] font-semibold' : 'text-[#475569] hover:bg-[#F8FAFC]'
            }"
          >
            <span>${c.label}</span>
            <span class="text-[11px] ${active ? 'text-[#2F6FED]' : 'text-[#94A3B8]'}">${c.count}</span>
          </button>
        `;
      }).join('');

      const platList = document.getElementById('template-platforms-list');
      platList.innerHTML = TEMPLATE_PLATFORMS.map((pl) => {
        const active = appState.templatePlatform === pl;
        return `
          <button
            type="button"
            data-tpl-plat="${pl}"
            class="tpl-plat-btn w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition-colors ${
              active ? 'bg-[#EEF4FF] text-[#2F6FED] font-semibold' : 'text-[#475569] hover:bg-[#F8FAFC]'
            }"
          >
            <span>${pl}</span>
            ${active ? '<span class="text-[11px]">✓</span>' : ''}
          </button>
        `;
      }).join('');

      catList.querySelectorAll('.tpl-cat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          appState.templateCategory = btn.getAttribute('data-tpl-cat');
          renderTemplatesView();
        });
      });

      platList.querySelectorAll('.tpl-plat-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-tpl-plat');
          appState.templatePlatform = appState.templatePlatform === val ? 'all' : val;
          renderTemplatesView();
        });
      });

      const visibleTemplates = appState.templates.filter((t) => {
        const matchCat = appState.templateCategory === 'all' || t.category === appState.templateCategory;
        const matchPlat = appState.templatePlatform === 'all' || t.platformLabel === appState.templatePlatform;
        return matchCat && matchPlat;
      });

      document.getElementById('templates-meta-label').textContent =
        `${visibleTemplates.length} ${visibleTemplates.length === 1 ? 'сценарий' : 'сценария'} · демонстрационные данные`;

      const grid = document.getElementById('templates-grid');
      grid.innerHTML = visibleTemplates
        .map((tpl) => {
          const stripHtml = tpl.stripNodes
            .map(
              (n, idx) => `
              <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#E5E9F0] text-[11px] font-medium text-[#334155] shadow-2xs">
                <span class="w-1.5 h-1.5 rounded-full ${n.dot}"></span>
                <span>${n.label}</span>
              </span>
              ${idx < tpl.stripNodes.length - 1 ? '<span class="w-3 h-[1.5px] bg-[#CBD5E1]"></span>' : ''}
            `
            )
            .join('');

          return `
            <article class="bg-white rounded-xl border border-[#E5E9F0] shadow-card overflow-hidden flex flex-col justify-between">
              <div>
                <div class="h-28 bg-[#F8FAFC] border-b border-[#F1F5F9] flex items-center justify-center px-4">
                  <div class="flex items-center flex-wrap justify-center gap-1">${stripHtml}</div>
                </div>
                <div class="p-5">
                  <div class="flex items-start justify-between gap-2">
                    <h3 class="text-[14.5px] font-bold text-[#0F172A]">${tpl.title}</h3>
                    <span class="px-2 py-0.5 rounded-md text-[10.5px] font-semibold shrink-0 ${tpl.badgeStyle}">${tpl.badge}</span>
                  </div>
                  <p class="text-[12px] text-[#64748B] mt-1.5 leading-relaxed">${tpl.description}</p>
                  <div class="flex items-center gap-3 text-[11px] text-[#94A3B8] mt-3.5 pt-3 border-t border-[#F1F5F9]">
                    <span>${tpl.nodesCount} нодов</span>
                    <span>${tpl.platformLabel}</span>
                    <span>${tpl.level}</span>
                  </div>
                </div>
              </div>

              <div class="px-5 pb-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  data-preview-tpl="${tpl.id}"
                  class="preview-tpl-btn h-9 rounded-lg bg-white hover:bg-[#F8FAFC] border border-[#E5E9F0] text-[12px] font-medium text-[#334155] transition-colors"
                >
                  Предпросмотр
                </button>
                <button
                  type="button"
                  data-use-tpl="${tpl.id}"
                  class="use-tpl-btn h-9 rounded-lg bg-[#2F6FED] hover:bg-[#235BD4] text-white text-[12px] font-medium transition-colors"
                >
                  Использовать
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      grid.querySelectorAll('.preview-tpl-btn').forEach((btn) => {
        btn.addEventListener('click', () => openTemplatePreview(btn.getAttribute('data-preview-tpl')));
      });

      grid.querySelectorAll('.use-tpl-btn').forEach((btn) => {
        btn.addEventListener('click', () => applyTemplateToProject(btn.getAttribute('data-use-tpl')));
      });
    }

    function openTemplatePreview(tplId) {
      const tpl = appState.templates.find((t) => t.id === tplId);
      if (!tpl) return;
      appState.previewTemplateId = tplId;
      document.getElementById('tp-title').textContent = tpl.title;
      document.getElementById('tp-meta').textContent = `${tpl.nodesCount} нодов · ${tpl.platformLabel} · ${tpl.level}`;
      document.getElementById('tp-desc').textContent = tpl.description;
      document.getElementById('tp-nodes-flow').innerHTML = tpl.stripNodes
        .map(
          (n, idx) => `
          <span class="px-3 py-1.5 rounded-lg bg-white border border-[#E5E9F0] text-[12px] font-medium text-[#0F172A] flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full ${n.dot}"></span>${n.label}
          </span>
          ${idx < tpl.stripNodes.length - 1 ? '<span class="text-[#94A3B8]">→</span>' : ''}
        `
        )
        .join('');

      const modal = document.getElementById('template-preview-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function applyTemplateToProject(tplId) {
      const tpl = appState.templates.find((t) => t.id === tplId);
      if (!tpl) return;
      const newProj = {
        id: `proj-${Date.now()}`,
        title: tpl.title,
        description: tpl.description,
        platforms: tpl.platformLabel.includes('VK') ? ['Telegram', 'ВКонтакте'] : tpl.platformLabel.includes('ВКонтакте') ? ['ВКонтакте'] : ['Telegram'],
        status: 'Черновик',
        updatedLabel: 'Создан только что',
        nodesCount: tpl.nodesCount,
        platformsCountLabel: tpl.platformLabel.includes('+') ? '2 платформы' : '1 платформа',
        iconType: 'chat',
      };
      appState.projects.unshift(newProj);
      appState.activeProjectId = newProj.id;
      document.getElementById('editor-project-title').textContent = newProj.title;
      showToast(`Создан проект из шаблона «${tpl.title}»`);
      switchView('editor');
    }

    // =========================================================================
    // VIEW 3: РЕДАКТОР СЦЕНАРИЕВ (CANVAS, INSPECTOR, BOTTOM PANEL)
    // =========================================================================
    function renderNodePalette(filterText = '') {
      const q = filterText.trim().toLowerCase();
      const container = document.getElementById('node-palette-categories');

      container.innerHTML = appState.paletteCategories
        .map((cat) => {
          const items = cat.items.filter((i) => !q || i.name.toLowerCase().includes(q));
          if (items.length === 0) return '';

          const cardsHtml = items
            .map(
              (item) => `
              <button
                type="button"
                data-add-node-type="${item.type}"
                data-add-node-name="${item.name}"
                class="palette-node-btn flex flex-col items-center justify-center p-2 rounded-lg border border-[#E5E9F0] hover:border-[#2F6FED] hover:bg-[#F8FAFC] transition-colors text-center"
              >
                <span class="w-6 h-6 rounded-md ${item.color} flex items-center justify-center text-[11px] font-bold mb-1">${item.code}</span>
                <span class="text-[10px] font-medium text-[#334155] leading-tight truncate w-full">${item.name}</span>
              </button>
            `
            )
            .join('');

          return `
            <div>
              <div class="flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-[0.05em] text-[#94A3B8] mb-1.5">
                <span>${cat.title}</span>
                <span>${items.length}</span>
              </div>
              <div class="grid grid-cols-3 gap-1.5">${cardsHtml}</div>
            </div>
          `;
        })
        .join('');

      container.querySelectorAll('.palette-node-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const name = btn.getAttribute('data-add-node-name');
          const type = btn.getAttribute('data-add-node-type');
          addCanvasNode(type, name);
        });
      });
    }

    function addCanvasNode(type, label) {
      const id = `node-${Date.now()}`;
      const offset = appState.canvasNodes.length * 18;
      const newNode = {
        id,
        title: label,
        subtitle: 'Пользовательский блок',
        sectionLabel: 'Параметр блока',
        pillText: 'Настроить значение',
        badge: '⚡',
        badgeStyle: 'bg-[#EEF4FF] text-[#2F6FED]',
        x: 280 + (offset % 160),
        y: 80 + (offset % 150),
        message: 'Сообщение нового блока сценария',
        keyboard: 'none',
        hasInput: true,
        hasOutput: true,
      };
      appState.canvasNodes.push(newNode);
      appState.selectedNodeId = id;
      renderCanvasNodes();
      renderConnections();
      renderMinimap();
      renderInspector();
      showToast(`Добавлен узел «${label}»`);
    }

    function renderCanvasNodes() {
      const container = document.getElementById('nodes-container');
      container.innerHTML = appState.canvasNodes
        .map((node) => {
          const isSelected = appState.selectedNodeId === node.id;
          const isSim = appState.simActiveNodeId === node.id;

          const conditionFooter = node.isCondition
            ? `<div class="mt-2.5 pt-2 border-t border-[#F1F5F9] flex items-center justify-between text-[10px] text-[#64748B]">
                 <span class="inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>True</span>
                 <span class="inline-flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-slate-400"></span>False</span>
               </div>`
            : '';

          return `
            <div
              id="node-${node.id}"
              data-node-id="${node.id}"
              style="left: ${node.x}px; top: ${node.y}px; width: 176px;"
              class="flow-node absolute bg-white rounded-xl border border-[#E5E9F0] shadow-node p-3 cursor-grab active:cursor-grabbing ${
                isSelected ? 'selected' : ''
              } ${isSim ? 'sim-active' : ''}"
            >
              ${node.hasInput ? `<button type="button" data-port-type="input" data-port-node="${node.id}" aria-label="Входной порт узла ${node.title}" title="Вход" class="node-port node-port-in absolute -left-2 top-1/2 -translate-y-1/2"></button>` : ''}
              ${node.hasOutput ? `<button type="button" data-port-type="output" data-port-node="${node.id}" aria-label="Выходной порт узла ${node.title}" title="Выход" class="node-port node-port-out absolute -right-2 top-1/2 -translate-y-1/2"></button>` : ''}

              <div class="flex items-start justify-between gap-1.5">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="w-6 h-6 rounded-lg ${node.badgeStyle} flex items-center justify-center text-[11px] shrink-0">${node.badge}</span>
                  <div class="min-w-0">
                    <div class="text-[11.5px] font-bold text-[#0F172A] truncate leading-tight">${node.title}</div>
                    <div class="text-[9.5px] text-[#94A3B8] truncate leading-tight">${node.subtitle}</div>
                  </div>
                </div>
                <span class="text-[#94A3B8] text-[10px] leading-none">•••</span>
              </div>

              <div class="mt-2.5">
                <div class="text-[9.5px] text-[#64748B] truncate">${node.sectionLabel}</div>
                <div class="mt-1 px-2 py-1 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[10px] font-medium text-[#334155] truncate">
                  ${node.pillText}
                </div>
              </div>
              ${conditionFooter}
            </div>
          `;
        })
        .join('');

      document.getElementById('canvas-stats-text').textContent =
        `${appState.canvasNodes.length} нода · ${appState.connections.length} связи`;

      // Pointer-based drag works with mouse, pen and touch.
      container.querySelectorAll('.flow-node').forEach((el) => {
        const nodeId = el.getAttribute('data-node-id');
        el.addEventListener('pointerdown', (e) => {
          if (e.target.closest('[data-port-type]')) return;
          e.preventDefault();
          appState.selectedNodeId = nodeId;
          container.querySelectorAll('.flow-node').forEach((nodeEl) => {
            nodeEl.classList.toggle('selected', nodeEl.dataset.nodeId === nodeId);
          });
          renderInspector();
          const nodeObj = appState.canvasNodes.find((n) => n.id === nodeId);
          if (!nodeObj) return;
          const startX = e.clientX;
          const startY = e.clientY;
          const origX = nodeObj.x;
          const origY = nodeObj.y;
          const pointerId = e.pointerId;
          function onMove(ev) {
            if (ev.pointerId !== pointerId) return;
            const dx = (ev.clientX - startX) / appState.zoom;
            const dy = (ev.clientY - startY) / appState.zoom;
            nodeObj.x = Math.max(12, Math.round(origX + dx));
            nodeObj.y = Math.max(12, Math.round(origY + dy));
            el.style.left = `${nodeObj.x}px`;
            el.style.top = `${nodeObj.y}px`;
            renderConnections();
            renderMinimap();
          }
          function onUp(ev) {
            if (ev.pointerId !== pointerId) return;
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            renderConnections();
            renderMinimap();
            persistAtlasState();
          }
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        });
      });

      // Connect an output port to an input port. This is intentionally a simple demo interaction.
      container.querySelectorAll('[data-port-type]').forEach((port) => {
        port.addEventListener('pointerdown', (event) => event.stopPropagation());
        port.addEventListener('click', (event) => {
          event.stopPropagation();
          const type = port.dataset.portType;
          const nodeId = port.dataset.portNode;
          if (type === 'output') {
            appState.pendingConnectionFrom = nodeId;
            showToast('Теперь выберите входной порт другого узла');
            return;
          }
          const from = appState.pendingConnectionFrom;
          if (!from) {
            showToast('Сначала выберите выходной порт');
            return;
          }
          if (from === nodeId) {
            showToast('Нельзя соединить узел с самим собой');
            return;
          }
          const exists = appState.connections.some((c) => c.from === from && c.to === nodeId);
          if (!exists) appState.connections.push({ from, to: nodeId });
          appState.pendingConnectionFrom = null;
          renderCanvasNodes();
          renderConnections();
          renderMinimap();
          persistAtlasState();
          showToast(exists ? 'Такая связь уже существует' : 'Связь добавлена');
        });
      });
    }

    function renderConnections() {
      const svg = document.getElementById('connections-svg');
      const stage = document.getElementById('canvas-stage');
      if (!svg || !stage) return;

      const w = stage.offsetWidth || 820;
      const h = stage.offsetHeight || 460;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

      const nodeWidth = 176;
      const nodeHeight = 104;

      const paths = appState.connections
        .map((conn) => {
          const fromNode = appState.canvasNodes.find((n) => n.id === conn.from);
          const toNode = appState.canvasNodes.find((n) => n.id === conn.to);
          if (!fromNode || !toNode) return '';

          const x1 = fromNode.x + nodeWidth;
          const y1 = fromNode.y + nodeHeight / 2;
          const x2 = toNode.x;
          const y2 = toNode.y + nodeHeight / 2;

          const midX = (x1 + x2) / 2;
          const ctrlY1 = y1 + (conn.curveOffset || 0) * 0.35;
          const ctrlY2 = y2 + (conn.curveOffset || 0);

          const isHighlighted =
            appState.simActiveNodeId === fromNode.id || appState.simActiveNodeId === toNode.id;

          return `
            <path
              d="M ${x1} ${y1} C ${midX} ${ctrlY1}, ${midX} ${ctrlY2}, ${x2} ${y2}"
              fill="none"
              stroke="${isHighlighted ? '#10B981' : '#8FA3C8'}"
              stroke-width="${isHighlighted ? '2.4' : '1.75'}"
            />
          `;
        })
        .join('');

      svg.innerHTML = paths;
    }

    function renderMinimap() {
      const inner = document.getElementById('minimap-inner');
      if (!inner) return;
      inner.innerHTML = appState.canvasNodes
        .map((n) => {
          const left = Math.min(82, Math.max(4, (n.x / 720) * 85));
          const top = Math.min(72, Math.max(6, (n.y / 380) * 72));
          const active = appState.selectedNodeId === n.id;
          return `<span style="left:${left}%;top:${top}%;" class="absolute w-3.5 h-2 rounded-[2px] ${
            active ? 'bg-[#2F6FED]' : 'bg-slate-300'
          }"></span>`;
        })
        .join('');
    }

    function renderInspector() {
      const node =
        appState.canvasNodes.find((n) => n.id === appState.selectedNodeId) || appState.canvasNodes[0];
      if (!node) return;

      document.getElementById('inspector-title').textContent =
        node.id === 'vk-notify' ? 'Уведомление администратору' : node.title;
      document.getElementById('inspector-subtitle').textContent = `${node.title} · ${node.subtitle}`;
      document.getElementById('insp-node-name').value =
        node.id === 'vk-notify' ? 'Уведомление администратору' : node.sectionLabel;
      document.getElementById('insp-node-message').value = node.message || '';
      document.getElementById('insp-keyboard').value = node.keyboard || 'none';
    }

    function renderBottomPanels() {
      document.querySelectorAll('.bottom-tab').forEach((btn) => {
        const tab = btn.getAttribute('data-bottom-tab');
        const active = tab === appState.bottomTab;
        btn.classList.toggle('text-[#2F6FED]', active);
        btn.classList.toggle('font-semibold', active);
        btn.classList.toggle('border-[#2F6FED]', active);
        btn.classList.toggle('text-[#64748B]', !active);
        btn.classList.toggle('font-medium', !active);
        btn.classList.toggle('border-transparent', !active);
      });

      document.getElementById('bottom-panel-logs').classList.toggle('hidden', appState.bottomTab !== 'logs');
      document.getElementById('bottom-panel-emulator').classList.toggle('hidden', appState.bottomTab !== 'emulator');
      document.getElementById('bottom-panel-variables').classList.toggle('hidden', appState.bottomTab !== 'variables');

      // Render logs
      document.getElementById('bottom-panel-logs').innerHTML = appState.executionLogs
        .map(
          (log) => `
          <div class="flex items-center justify-between gap-3 py-1">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="text-[#94A3B8]">${log.time}</span>
              <span class="px-2 py-0.5 rounded text-[10.5px] font-semibold ${log.badge}">${log.level}</span>
              <span class="text-[#1E293B] truncate">${log.text}</span>
            </div>
            <span class="text-[#94A3B8] shrink-0">${log.node}</span>
          </div>
        `
        )
        .join('');

      // Render chat messages
      document.getElementById('chat-messages-box').innerHTML = appState.chatMessages
        .map((m) =>
          m.sender === 'bot'
            ? `<div class="max-w-md px-3.5 py-2 rounded-xl bg-white border border-[#E5E9F0] text-[12px] text-[#334155]">${m.text}</div>`
            : `<div class="flex justify-end"><div class="max-w-xs px-3.5 py-2 rounded-xl bg-[#2F6FED] text-white text-[12px] font-medium">${m.text}</div></div>`
        )
        .join('');

      // Render session state
      document.getElementById('session-state-list').innerHTML = Object.entries(appState.sessionState)
        .map(
          ([k, v]) => `
          <div class="flex items-center justify-between gap-2">
            <dt class="text-[#94A3B8]">${k}</dt>
            <dd class="font-semibold text-[#0F172A]">${v}</dd>
          </div>
        `
        )
        .join('');

      // Render session variables table
      document.getElementById('session-vars-tbody').innerHTML = Object.entries(appState.sessionState)
        .map(
          ([k, v]) => `
          <tr>
            <td class="py-2 px-3 text-[#2F6FED]">${k}</td>
            <td class="py-2 px-3 text-[#0F172A]">${v}</td>
            <td class="py-2 px-3 text-[#64748B] font-sans">Эмулятор чата</td>
          </tr>
        `
        )
        .join('');
    }

    // =========================================================================
    // VIEW 4: ЭКСПОРТ СЦЕНАРИЯ
    // =========================================================================
    const FRAMEWORK_META = {
      aiogram_vk: {
        footer: 'Python 3.11 · aiogram 3.x · UTF-8',
        reqs: `aiogram==3.13.1\nvkbottle==4.3.12\npython-dotenv==1.0.1\naiohttp==3.10.10`,
      },
      aiogram_only: {
        footer: 'Python 3.11 · aiogram 3.x · UTF-8',
        reqs: `aiogram==3.13.1\npython-dotenv==1.0.1\naiohttp==3.10.10`,
      },
      ptb_vk: {
        footer: 'Python 3.12 · python-telegram-bot 21.x · UTF-8',
        reqs: `python-telegram-bot==21.6\nvkbottle==4.3.12\npython-dotenv==1.0.1`,
      },
    };

    function getExportFiles() {
      const fw = FRAMEWORK_META[appState.framework];
      const handlersCode =
        appState.framework === 'ptb_vk'
          ? `import os

from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes


# Сценарий сформирован в визуальном редакторе Atlas
async def node_telegram_start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        "Здравствуйте! Чем можем помочь?"
    )


# Следующие обработчики соответствуют связям графа.
# Значения секретов читаются из переменных окружения.`
          : `import os

from aiogram import Bot, Dispatcher, types
from aiogram.filters import CommandStart

bot = Bot(token=os.getenv("TG_BOT_TOKEN"))
dp = Dispatcher()


# Сценарий сформирован в визуальном редакторе Atlas
@dp.message(CommandStart())
async def node_telegram_start(message: types.Message):
    await message.answer(
        "Здравствуйте! Чем можем помочь?"
    )


# Следующие обработчики соответствуют связям графа.
# Значения секретов читаются из переменных окружения.`;

      return {
        'bot_handlers.py': handlersCode,
        'config.py': `import os
from dataclasses import dataclass
from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    tg_bot_token: str = os.getenv("TG_BOT_TOKEN", "")
    vk_group_token: str = os.getenv("VK_GROUP_TOKEN", "")
    admin_vk_id: int = int(os.getenv("ADMIN_VK_ID", "19044218"))
    scenario_name: str = "Бот приёма заявок СТО"


settings = Settings()`,
        'requirements.txt': fw.reqs,
        Dockerfile: `FROM python:3.11-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["python", "bot_handlers.py"]`,
        '.env.example': `TG_BOT_TOKEN=your_telegram_bot_token_here\nVK_GROUP_TOKEN=your_vk_community_token_here\nADMIN_VK_ID=19044218`,
        'README.md': `# Бот приёма заявок СТО\n\nСгенерировано в **atlas.**.\nЗапуск: \`pip install -r requirements.txt && python bot_handlers.py\``,
      };
    }

    function highlightExportCode(filename, code) {
      const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
      return code
        .split('\n')
        .map((line) => {
          const escaped = esc(line);
          if (escaped.trim().startsWith('#')) return `<span class="tok-com">${escaped}</span>`;
          if (filename === 'requirements.txt') {
            return escaped.replace(/^([a-zA-Z0-9_-]+)(==)(.+)$/, '<span class="tok-fn">$1</span><span class="tok-op">$2</span><span class="tok-str">$3</span>');
          }
          if (filename === 'Dockerfile') {
            return escaped.replace(/^(FROM|WORKDIR|ENV|COPY|RUN|CMD)\b/, '<span class="tok-kw">$1</span>');
          }
          const strTokens = [];
          let out = escaped.replace(/"([^"]*)"/g, (_, inner) => {
            const idx = strTokens.length;
            strTokens.push(`<span class="tok-str">"${inner}"</span>`);
            return `__STR_${idx}__`;
          });
          out = out.replace(/(@[a-zA-Z0-9_.]+)/g, '<span class="tok-dec">$1</span>');
          out = out.replace(/\b(import|from|async|def|await|class|return)\b/g, '<span class="tok-kw">$1</span>');
          out = out.replace(/\b(Bot|Dispatcher|CommandStart|Update|ApplicationBuilder|CommandHandler|ContextTypes|Settings|dataclass|node_telegram_start|load_dotenv)\b/g, '<span class="tok-fn">$1</span>');
          strTokens.forEach((tok, idx) => {
            out = out.replace(`__STR_${idx}__`, tok);
          });
          return out;
        })
        .join('\n');
    }

    function renderExportPanel() {
      const tabs = ['bot_handlers.py', 'config.py', 'requirements.txt', 'Dockerfile'];
      if (appState.includeReadme) tabs.push('README.md');
      if (!tabs.includes(appState.exportTab)) appState.exportTab = 'bot_handlers.py';

      const tabsBar = document.getElementById('code-tabs-bar');
      tabsBar.innerHTML = tabs
        .map((tab) => {
          const active = tab === appState.exportTab;
          return `<button type="button" data-export-tab="${tab}" class="exp-tab py-2.5 whitespace-nowrap border-b-2 transition-colors ${
            active ? 'border-[#3B82F6] text-white font-medium' : 'border-transparent text-[#8A94A6] hover:text-[#CBD5E1]'
          }">${tab}</button>`;
        })
        .join('');

      tabsBar.querySelectorAll('.exp-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          appState.exportTab = btn.getAttribute('data-export-tab');
          renderExportPanel();
        });
      });

      const files = getExportFiles();
      document.getElementById('code-preview-pre').innerHTML = highlightExportCode(
        appState.exportTab,
        files[appState.exportTab] || ''
      );
      document.getElementById('code-runtime-status').textContent = FRAMEWORK_META[appState.framework].footer;
    }

    function createZipBlob(fileEntries) {
      const encoder = new TextEncoder();
      const crcTable = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        crcTable[i] = c;
      }
      const crc32 = (bytes) => {
        let crc = 0xffffffff;
        for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
        return (crc ^ 0xffffffff) >>> 0;
      };

      const localParts = [];
      const centralParts = [];
      let offset = 0;

      fileEntries.forEach(([name, content]) => {
        const nameBytes = encoder.encode(name);
        const dataBytes = encoder.encode(content);
        const crc = crc32(dataBytes);

        const lh = new ArrayBuffer(30);
        const lv = new DataView(lh);
        lv.setUint32(0, 0x04034b50, true);
        lv.setUint16(4, 20, true);
        lv.setUint16(6, 0x0800, true);
        lv.setUint16(14, crc, true);
        lv.setUint32(18, dataBytes.length, true);
        lv.setUint32(22, dataBytes.length, true);
        lv.setUint16(26, nameBytes.length, true);
        localParts.push(new Uint8Array(lh), nameBytes, dataBytes);

        const ch = new ArrayBuffer(46);
        const cv = new DataView(ch);
        cv.setUint32(0, 0x02014b50, true);
        cv.setUint16(4, 20, true);
        cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true);
        cv.setUint16(16, crc, true);
        cv.setUint32(20, dataBytes.length, true);
        cv.setUint32(24, dataBytes.length, true);
        cv.setUint16(28, nameBytes.length, true);
        cv.setUint32(42, offset, true);
        centralParts.push(new Uint8Array(ch), nameBytes);

        offset += 30 + nameBytes.length + dataBytes.length;
      });

      const centralStart = offset;
      let centralSize = 0;
      centralParts.forEach((p) => (centralSize += p.length));

      const eocd = new ArrayBuffer(22);
      const ev = new DataView(eocd);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(8, fileEntries.length, true);
      ev.setUint16(10, fileEntries.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, centralStart, true);

      return new Blob([...localParts, ...centralParts, new Uint8Array(eocd)], { type: 'application/zip' });
    }

    // =========================================================================
    // GLOBAL EVENTS, MODALS & INITIALIZATION
    // =========================================================================
    let toastTimer = null;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-text').textContent = msg;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 2500);
    }

    // Sidebar & Jump Navigation
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nav = btn.getAttribute('data-nav');
        if (nav === 'runs') switchView('runs');
        else if (nav === 'docs') switchView('docs');
        else switchView(nav);
        closeMobileSidebar();
      });
    });

    document.querySelectorAll('[data-jump-nav]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-jump-nav')));
    });

    document.getElementById('brand-home-btn').addEventListener('click', () => switchView('projects'));
    document.getElementById('breadcrumb-root').addEventListener('click', () => switchView('projects'));

    // Projects Filters & New Project Modal
    document.getElementById('project-search-input').addEventListener('input', renderProjectsView);
    document.getElementById('filter-platform').addEventListener('change', renderProjectsView);
    document.getElementById('filter-status').addEventListener('change', renderProjectsView);
    document.getElementById('btn-reset-filters').addEventListener('click', () => {
      document.getElementById('project-search-input').value = '';
      document.getElementById('filter-platform').value = 'all';
      document.getElementById('filter-status').value = 'all';
      renderProjectsView();
    });
    document.getElementById('btn-from-template').addEventListener('click', () => switchView('templates'));

    const npModal = document.getElementById('new-project-modal');
    document.getElementById('btn-new-project').addEventListener('click', () => {
      npModal.classList.remove('hidden');
      npModal.classList.add('flex');
    });
    document.getElementById('close-new-project').addEventListener('click', () => {
      npModal.classList.add('hidden');
      npModal.classList.remove('flex');
    });
    document.getElementById('cancel-new-project').addEventListener('click', () => {
      npModal.classList.add('hidden');
      npModal.classList.remove('flex');
    });
    document.getElementById('new-project-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('np-title').value.trim();
      if (!title) return;
      const desc = document.getElementById('np-desc').value.trim() || 'Новый сценарий бота';
      const platVal = document.getElementById('np-platform').value;
      const status = document.getElementById('np-status').value;

      appState.projects.unshift({
        id: `proj-${Date.now()}`,
        title,
        description: desc,
        platforms: platVal.includes('+') ? ['Telegram', 'ВКонтакте'] : [platVal],
        status,
        updatedLabel: 'Изменён только что',
        nodesCount: 6,
        platformsCountLabel: platVal.includes('+') ? '2 платформы' : '1 платформа',
        iconType: 'chat',
      });

      document.getElementById('new-project-form').reset();
      npModal.classList.add('hidden');
      npModal.classList.remove('flex');
      renderProjectsView();
      showToast(`Проект «${title}» создан`);
    });

    // Template Preview Modal Controls
    const tpModal = document.getElementById('template-preview-modal');
    document.getElementById('close-tp-modal').addEventListener('click', () => {
      tpModal.classList.add('hidden');
      tpModal.classList.remove('flex');
    });
    document.getElementById('tp-cancel-btn').addEventListener('click', () => {
      tpModal.classList.add('hidden');
      tpModal.classList.remove('flex');
    });
    document.getElementById('tp-use-btn').addEventListener('click', () => {
      tpModal.classList.add('hidden');
      tpModal.classList.remove('flex');
      if (appState.previewTemplateId) applyTemplateToProject(appState.previewTemplateId);
    });

    // Editor Actions, Inspector & Bottom Panels
    document.getElementById('node-palette-search').addEventListener('input', (e) => renderNodePalette(e.target.value));
    document.getElementById('canvas-add-node-btn').addEventListener('click', () => addCanvasNode('tg_msg', 'Сообщение'));
    document.getElementById('canvas-align-btn').addEventListener('click', () => {
      const cols = [42, 248, 472, 472];
      const rows = [175, 130, 42, 235];
      appState.canvasNodes.forEach((n, i) => {
        if (i < 4) {
          n.x = cols[i];
          n.y = rows[i];
        }
      });
      renderCanvasNodes();
      renderConnections();
      renderMinimap();
      showToast('Узлы выровнены по сетке');
    });
    document.getElementById('canvas-reset-view-btn').addEventListener('click', () => {
      appState.zoom = 1;
      document.getElementById('canvas-stage').style.transform = 'scale(1)';
      document.getElementById('canvas-zoom-label').textContent = '100%';
    });

    function applyZoom(delta) {
      appState.zoom = Math.min(1.35, Math.max(0.75, +(appState.zoom + delta).toFixed(2)));
      document.getElementById('canvas-stage').style.transform = `scale(${appState.zoom})`;
      document.getElementById('canvas-zoom-label').textContent = `${Math.round(appState.zoom * 100)}%`;
    }
    document.getElementById('zoom-in-btn').addEventListener('click', () => applyZoom(0.1));
    document.getElementById('zoom-out-btn').addEventListener('click', () => applyZoom(-0.1));
    document.getElementById('zoom-fit-btn').addEventListener('click', () => {
      appState.zoom = 1;
      document.getElementById('canvas-stage').style.transform = 'scale(1)';
      document.getElementById('canvas-zoom-label').textContent = '100%';
    });

    document.getElementById('insp-tab-params').addEventListener('click', () => {
      document.getElementById('insp-params-content').classList.remove('hidden');
      document.getElementById('insp-settings-content').classList.add('hidden');
      document.getElementById('insp-tab-params').className = 'py-2 font-semibold text-[#2F6FED] border-b-2 border-[#2F6FED]';
      document.getElementById('insp-tab-settings').className = 'py-2 font-medium text-[#64748B] hover:text-[#0F172A] border-b-2 border-transparent';
    });
    document.getElementById('insp-tab-settings').addEventListener('click', () => {
      document.getElementById('insp-settings-content').classList.remove('hidden');
      document.getElementById('insp-params-content').classList.add('hidden');
      document.getElementById('insp-tab-settings').className = 'py-2 font-semibold text-[#2F6FED] border-b-2 border-[#2F6FED]';
      document.getElementById('insp-tab-params').className = 'py-2 font-medium text-[#64748B] hover:text-[#0F172A] border-b-2 border-transparent';
    });

    document.getElementById('insp-apply-btn').addEventListener('click', () => {
      const node = appState.canvasNodes.find((n) => n.id === appState.selectedNodeId);
      if (!node) return;
      const newName = document.getElementById('insp-node-name').value.trim();
      const newMsg = document.getElementById('insp-node-message').value.trim();
      if (newName) {
        if (node.id === 'vk-notify') node.sectionLabel = newName;
        else node.title = newName;
      }
      if (newMsg) {
        node.message = newMsg;
        if (!node.isCondition) node.pillText = newMsg;
      }
      renderCanvasNodes();
      showToast('Параметры блока применены');
    });

    document.getElementById('insp-delete-btn').addEventListener('click', () => {
      if (appState.canvasNodes.length <= 1) {
        showToast('На холсте должен оставаться минимум один узел');
        return;
      }
      const id = appState.selectedNodeId;
      appState.canvasNodes = appState.canvasNodes.filter((n) => n.id !== id);
      appState.connections = appState.connections.filter((c) => c.from !== id && c.to !== id);
      appState.selectedNodeId = appState.canvasNodes[0].id;
      renderCanvasNodes();
      renderConnections();
      renderMinimap();
      renderInspector();
      showToast('Узел удалён');
    });

    document.querySelectorAll('.bottom-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.bottomTab = btn.getAttribute('data-bottom-tab');
        renderBottomPanels();
      });
    });

    document.getElementById('chat-send-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-message-input');
      const text = input.value.trim();
      if (!text) return;
      appState.chatMessages.push({ sender: 'user', text });
      appState.chatMessages.push({
        sender: 'bot',
        text: `Заявка зафиксирована («${text}»). Уведомление отправлено администратору в VK.`,
      });
      appState.sessionState.current_step = 'lead_sent_to_vk';
      appState.sessionState.last_client_input = text;
      input.value = '';
      renderBottomPanels();
    });

    document.getElementById('reset-chat-btn').addEventListener('click', () => {
      appState.chatMessages = [
        { sender: 'bot', text: 'Здравствуйте! Чем можем помочь?' },
        { sender: 'user', text: 'Хочу записаться на диагностику' },
        { sender: 'bot', text: 'Отлично. Напишите, пожалуйста, марку и модель автомобиля.' },
      ];
      appState.sessionState = {
        platform: 'telegram',
        user_id: 'demo_user_01',
        current_step: 'request_details',
      };
      renderBottomPanels();
      showToast('Тестовый диалог сброшен');
    });

    document.getElementById('editor-run-test-btn').addEventListener('click', () => {
      appState.bottomTab = 'emulator';
      renderBottomPanels();
      const seq = ['tg-trigger', 'condition-1', 'tg-greeting', 'vk-notify'];
      let step = 0;
      const timer = setInterval(() => {
        appState.simActiveNodeId = seq[step] || null;
        renderCanvasNodes();
        renderConnections();
        step++;
        if (step > seq.length) {
          clearInterval(timer);
          appState.simActiveNodeId = null;
          renderCanvasNodes();
          renderConnections();
          showToast('Тестовый прогон сценария завершён');
        }
      }, 360);
    });

    document.getElementById('editor-save-btn').addEventListener('click', () => { persistAtlasState(); const active = appState.projects.find((p) => p.id === appState.activeProjectId); if (active) active.updatedLabel = 'Изменён только что'; showToast('Сценарий сохранён в этом браузере'); });
    document.getElementById('editor-validate-btn').addEventListener('click', () => {
      const issues = [];
      if (!appState.canvasNodes.length) issues.push('На холсте нет узлов');
      const startNodes = appState.canvasNodes.filter((n) => !n.hasInput);
      if (!startNodes.length) issues.push('Добавьте стартовый триггер');
      appState.canvasNodes.forEach((node) => {
        if (!node.title || !node.title.trim()) issues.push(`У узла ${node.id} не задано название`);
        if (node.isCondition && !appState.connections.some((c) => c.from === node.id)) issues.push(`Условие «${node.title}» не имеет выходящих связей`);
      });
      if (issues.length) {
        const line = issues.slice(0, 3).join('; ');
        appState.executionLogs.unshift({ time: new Date().toLocaleTimeString('ru-RU'), level: 'Error', badge: 'bg-rose-50 text-rose-700', text: line, node: 'Проверка графа' });
        appState.bottomTab = 'logs';
        renderBottomPanels();
        showToast(`Найдено замечаний: ${issues.length}`);
      } else {
        appState.executionLogs.unshift({ time: new Date().toLocaleTimeString('ru-RU'), level: 'Success', badge: 'bg-emerald-50 text-emerald-700', text: `Проверка пройдена: ${appState.canvasNodes.length} узла, ${appState.connections.length} связи`, node: 'Проверка графа' });
        appState.bottomTab = 'logs';
        renderBottomPanels();
        showToast('Проверка графа пройдена');
      }
      persistAtlasState();
    });
    document.getElementById('editor-export-btn').addEventListener('click', () => switchView('export'));

    // Export Controls & ZIP Download
    document.getElementById('framework-select').addEventListener('change', (e) => {
      appState.framework = e.target.value;
      renderExportPanel();
    });
    document.getElementById('chk-docker').addEventListener('change', (e) => (appState.includeDocker = e.target.checked));
    document.getElementById('chk-reqs').addEventListener('change', (e) => (appState.includeReqs = e.target.checked));
    document.getElementById('chk-env').addEventListener('change', (e) => (appState.includeEnv = e.target.checked));
    document.getElementById('chk-readme').addEventListener('change', (e) => {
      appState.includeReadme = e.target.checked;
      renderExportPanel();
    });

    document.querySelectorAll('.toggle-token-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const inp = document.getElementById(btn.getAttribute('data-toggle-token'));
        if (inp) inp.type = inp.type === 'password' ? 'text' : 'password';
      });
    });

    document.getElementById('btn-copy-code').addEventListener('click', () => {
      const files = getExportFiles();
      const ta = document.createElement('textarea');
      ta.value = files[appState.exportTab] || '';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      document.getElementById('copy-btn-label').textContent = 'Скопировано!';
      showToast(`Код ${appState.exportTab} скопирован`);
      setTimeout(() => (document.getElementById('copy-btn-label').textContent = 'Копировать код'), 1800);
    });

    document.getElementById('btn-download-zip').addEventListener('click', () => {
      const files = getExportFiles();
      const entries = [
        ['bot_handlers.py', files['bot_handlers.py']],
        ['config.py', files['config.py']],
      ];
      if (appState.includeReqs) entries.push(['requirements.txt', files['requirements.txt']]);
      if (appState.includeDocker) {
        entries.push(['Dockerfile', files['Dockerfile']]);
        entries.push(['docker-compose.yml', 'version: "3.9"\nservices:\n  bot:\n    build: .\n    env_file: .env\n']);
      }
      if (appState.includeEnv) entries.push(['.env.example', files['.env.example']]);
      if (appState.includeReadme) entries.push(['README.md', files['README.md']]);

      const blob = createZipBlob(entries);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'atlas_bot_sto_project.zip';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(`Архив atlas_bot_sto_project.zip (${entries.length} файлов) скачан`);
    });

    // Workspace Switcher & Notifications
    const wsBtn = document.getElementById('workspace-switcher-btn');
    const wsDrop = document.getElementById('workspace-dropdown');
    wsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      wsDrop.classList.toggle('hidden');
    });
    document.querySelectorAll('.workspace-option').forEach((opt) => {
      opt.addEventListener('click', () => {
        const name = opt.getAttribute('data-workspace');
        document.getElementById('workspace-name').textContent = name;
        document.getElementById('breadcrumb-root').textContent = name === 'Личное пространство' ? 'Личное' : 'СТО';
        wsDrop.classList.add('hidden');
        showToast(`Рабочая область: «${name}»`);
      });
    });

    const notifBtn = document.getElementById('notifications-btn');
    const notifPop = document.getElementById('notifications-popover');
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      notifPop.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
      wsDrop.classList.add('hidden');
      notifPop.classList.add('hidden');
    });

    // Quick Search (⌘K) & Guide Modal
    const cmdModal = document.getElementById('cmd-modal');
    const cmdInput = document.getElementById('cmd-search-input');
    const cmdResults = document.getElementById('cmd-results');

    function getSearchEntries() {
      const list = [
        { title: 'Мои проекты', sub: 'Список сценариев и KPI', action: () => switchView('projects') },
        { title: 'Шаблоны ботов', sub: 'Готовые сценарии быстрого старта', action: () => switchView('templates') },
        { title: 'Редактор сценариев', sub: 'Холст узлов и эмулятор чата', action: () => switchView('editor') },
        { title: 'Экспорт кода', sub: 'Генерация Python и .ZIP архива', action: () => switchView('export') },
        { title: 'Выполнения', sub: 'Журнал запусков', action: () => switchView('runs') },
        { title: 'Документация', sub: 'Руководство платформы', action: () => switchView('docs') },
      ];
      appState.projects.forEach((p) => {
        list.push({
          title: p.title,
          sub: `Проект · ${p.status} · ${p.nodesCount} нодов`,
          action: () => {
            appState.activeProjectId = p.id;
            document.getElementById('editor-project-title').textContent = p.title;
            switchView('editor');
          },
        });
      });
      return list;
    }

    function renderCmdResults(q = '') {
      const items = getSearchEntries().filter(
        (i) => i.title.toLowerCase().includes(q.toLowerCase()) || i.sub.toLowerCase().includes(q.toLowerCase())
      );
      cmdResults.innerHTML = items
        .map(
          (item, idx) => `
          <button type="button" data-idx="${idx}" class="cmd-item w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#EEF4FF] text-left">
            <div>
              <div class="font-medium text-[#0F172A]">${item.title}</div>
              <div class="text-[11px] text-[#64748B]">${item.sub}</div>
            </div>
            <span class="text-[11px] text-[#2F6FED]">Открыть →</span>
          </button>`
        )
        .join('');
      cmdResults.querySelectorAll('.cmd-item').forEach((btn, i) => {
        btn.addEventListener('click', () => {
          items[i].action();
          cmdModal.classList.add('hidden');
          cmdModal.classList.remove('flex');
        });
      });
    }

    function openCmdModal() {
      cmdModal.classList.remove('hidden');
      cmdModal.classList.add('flex');
      cmdInput.value = '';
      renderCmdResults('');
      cmdInput.focus();
    }

    document.getElementById('open-cmd-btn').addEventListener('click', openCmdModal);
    cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
    cmdModal.addEventListener('click', (e) => {
      if (e.target === cmdModal) {
        cmdModal.classList.add('hidden');
        cmdModal.classList.remove('flex');
      }
    });

    const guideModal = document.getElementById('guide-modal');
    const openGuide = () => {
      guideModal.classList.remove('hidden');
      guideModal.classList.add('flex');
    };
    const closeGuide = () => {
      guideModal.classList.add('hidden');
      guideModal.classList.remove('flex');
    };
    document.getElementById('open-guide-btn').addEventListener('click', openGuide);
    document.getElementById('top-help-btn').addEventListener('click', openGuide);
    document.getElementById('close-guide-modal').addEventListener('click', closeGuide);
    document.getElementById('close-guide-footer').addEventListener('click', closeGuide);

    // Mobile Sidebar
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('mobile-backdrop');
    const openMobileSidebar = () => {
      sidebar.classList.remove('-translate-x-full');
      backdrop.classList.remove('hidden');
    };
    const closeMobileSidebar = () => {
      sidebar.classList.add('-translate-x-full');
      backdrop.classList.add('hidden');
    };
    document.getElementById('open-sidebar-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('close-sidebar-btn').addEventListener('click', closeMobileSidebar);
    backdrop.addEventListener('click', closeMobileSidebar);

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmdModal();
      } else if (e.key === 'Escape') {
        cmdModal.classList.add('hidden');
        cmdModal.classList.remove('flex');
        closeGuide();
        npModal.classList.add('hidden');
        npModal.classList.remove('flex');
        tpModal.classList.add('hidden');
        tpModal.classList.remove('flex');
        closeMobileSidebar();
      }
    });

    // Initial Boot
    renderNodePalette();
    renderProjectsView();
    const bootView = ['projects','templates','editor','export','runs','docs'].includes(appState.currentView) ? appState.currentView : 'projects';
    switchView(bootView);
    persistAtlasState();
