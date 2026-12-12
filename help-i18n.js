// ThreadVault v1.8.8 — 14-Language Help & Tutorial Content (9 AI Platforms + Active-AI Auto-Sort + Bookmarks + Handoff + Report)

const ACO_HELP_CONTENT = {
  "en": {
    "skipLink": "Skip to guide",
    "tocTitle": "Contents",
    "offlineBadge": "v1.8.8 · Offline Guide",
    "ariaToc": "Guide sections",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Quick Start & Auto-Save",
        "bullets": [
          "Pin ThreadVault in Chrome's toolbar, then open chatgpt.com, claude.ai, gemini.google.com, grok.com, copilot.microsoft.com, perplexity.ai, chat.deepseek.com, chat.mistral.ai, or poe.com (refresh any already-open tab once).",
          "Open the Side Panel via the toolbar icon, the floating Organizer button, or Alt+Shift+O.",
          "Conversations auto-index a few seconds after the AI finishes streaming.",
          "Save manually anytime via + Index Chat, the floating Save Chat button, or Alt+Shift+S.",
          "Click – beneath the floating dock to collapse it into a compact + toggle."
        ]
      },
      {
        "id": "folders",
        "title": "2. Folders, Pinning & Undo",
        "bullets": [
          "Click + Folder to create color-coded folders and assign chats from each card's folder dropdown.",
          "Filter by folder chips (All, Unsorted, custom) and combine with the platform filter (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Click Pin to keep important threads at the top, and use the sort menu to order by updated date, oldest, title, or message count.",
          "Accidentally deleted a chat, folder, or prompt? Click Undo in the bottom status bar immediately.",
          "Nested Subfolders & Auto-Folder Rules (Pro): Choose a Parent Folder inside + Folder to build hierarchies (clicking a parent includes all subfolders). Click Rules to auto-sort unsorted chats by keywords or run rules retroactively.",
          "Bulk Actions: Check multiple chat cards (or click Select all shown) to bulk Move to a folder, Export, or Delete with one-click Undo.",
          "In-Thread Message Bookmarks & Minimap (★): Hover any turn on ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe, Perplexity, DeepSeek, Mistral, or Poe (or open the Offline Reader) to star specific messages (☆/★) and jump across long threads using the interactive side Minimap rail.",
          "Active-AI Auto-Sort: When you open ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe, Perplexity, DeepSeek, Mistral, or Poe, ThreadVault automatically prioritizes conversations and matching folders for that AI at the top (toggleable in Filters)."
        ]
      },
      {
        "id": "search",
        "title": "3. Full-Text Search & Power Filters",
        "intro": "Search scans both conversation titles and every indexed message body, highlighting matches in snippets.",
        "table": {
          "headers": [
            "Goal",
            "Example Query"
          ],
          "rows": [
            [
              "Match multiple words in any order",
              "docker postgres migration"
            ],
            [
              "Filter by AI platform",
              "platform:claude regex"
            ],
            [
              "Filter by folder name",
              "in:coding api"
            ],
            [
              "Combine platform, folder & keywords",
              "platform:gemini in:research summary"
            ]
          ]
        },
        "bullets": [
          "Filters Panel & Active Chips: Click Filters to toggle platform, folder, and sort controls, and click × on any active filter chip to clear it immediately."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Prompt Library & /Slash Commands",
        "bullets": [
          "Open Prompt Library and click + Prompt to save reusable templates with {{variable}} placeholders (e.g. {{language}}, {{topic}}, {{code}}).",
          "Click Insert to paste directly into the active AI chat box, or Copy to copy to clipboard.",
          "Type / directly inside ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe, Perplexity, DeepSeek, Mistral, or Poe to open inline prompt autocomplete.",
          "Use ↑/↓ to select, Enter or Tab to insert, and Esc to close. Templates with {{variables}} open a quick fill-in dialog first.",
          "Prompt Chains (Pro): Switch to Prompt Chains to build multi-step workflows with shared {{variables}}, then click Run Chain to step through and insert each prompt in order."
        ]
      },
      {
        "id": "export",
        "title": "5. Export (MD, PDF, ZIP + Media) & Offline Reader",
        "bullets": [
          "Offline Reader: Click any chat title or Read to view formatted chats offline; click ↗ to reopen the live URL.",
          "Inside the Offline Reader, use Save to Drive (.md) or Save to Drive (.zip) to upload that conversation straight to your ThreadVault Google Drive folder.",
          "Cross-Model Chat Handoff (⇄): Click ⇄ on any chat card, inside the Offline Reader, or in Export & Backup to transfer full or compact context into ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe, Perplexity, DeepSeek, Mistral, or Poe—ThreadVault opens the target AI, copies a backup to your clipboard, and auto-inserts the prompt."
        ],
        "table": {
          "headers": [
            "Format",
            "Best For",
            "What's Included"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Headings, tables, lists, links, bold/italic, and fenced code blocks with language tags."
            ],
            [
              "PDF",
              "Sharing & printing",
              "Clean print-styled view—choose Save as PDF in Chrome's print dialog."
            ],
            [
              "ZIP (+ Media)",
              "Full archive with files",
              "chat.md, standalone chat.html, metadata.json, media/ (images, SVGs, audio, video), and attachments/ (AI-generated files & ZIPs)."
            ],
            [
              "Export View",
              "Project documentation",
              "Bundles all chats in your current folder/search into one Markdown file with a Table of Contents."
            ]
          ]
        },
        "tip": "Tip: Run Export Active to .ZIP (+ Media) while the chat is open in your active tab so session-protected images and files bundle cleanly."
      },
      {
        "id": "backup",
        "title": "6. Backup, Restore & Local Privacy",
        "bullets": [
          "Your data stays on your device unless you choose to send it. Nothing is uploaded automatically.",
          "Click Backup JSON to download a portable archive of your entire workspace.",
          "Click Restore JSON and choose Merge with existing (safe combine) or Replace all.",
          "Google Drive (optional): connect it in Export & Backup. Exports and backups go to a ThreadVault folder in your Drive; ThreadVault only sees files it created.",
          "Add a passphrase to encrypt Drive backups (AES-256-GCM). Without one the file is plain text, and a forgotten passphrase cannot be recovered.",
          "Click Full Report ↗ in Archive Stats to inspect saved chat counts, platform/folder breakdowns, storage size, last backup times, and plan usage limits—or export/print the report as Markdown or PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Workspace Report & Analysis",
        "intro": "Archive Stats shows your latest backup timestamp and plan quota at a glance. Click Full Report ↗ for a complete live audit of your workspace:",
        "bullets": [
          "Export & Share: Click Copy Report (.MD), Download .MD, or Print / PDF inside the Full Report dialog to save or share your workspace summary."
        ],
        "table": {
          "headers": [
            "Report Section",
            "What It Tracks"
          ],
          "rows": [
            [
              "Plan & Usage Limits",
              "Current plan tier, folder & prompt quota progress meters (3 folders / 5 prompts on Free vs. Unlimited on Pro), subfolders, active/total auto-rules, prompt chains, and Google Drive readiness."
            ],
            [
              "Archive & Storage Overview",
              "Saved chats, total messages, average messages/chat, live chrome.storage.local byte usage, media & attachment count, pinned chats, and unsorted chats."
            ],
            [
              "Backup & Activity Health",
              "Timestamps for Last Local JSON Backup, Last Google Drive Backup, Last Workspace Restore, Latest Chat Indexed, and Oldest Archived Chat."
            ],
            [
              "Platform & Folder Breakdowns",
              "Percentage bars across ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe, Perplexity, DeepSeek, Mistral, and Poe, plus per-folder chat counts (including nested subfolder paths)."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Shortcuts, Themes & Trial",
        "table": {
          "headers": [
            "Shortcut",
            "Action"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Open ThreadVault Side Panel"
            ],
            [
              "Alt + Shift + S",
              "Save & index the active AI chat"
            ],
            [
              "/ (in chat box)",
              "Open inline Prompt Library autocomplete"
            ],
            [
              "← / → / Home / End",
              "Switch Side Panel tabs via keyboard"
            ],
            [
              "Esc",
              "Close modals or the / prompt menu"
            ]
          ]
        },
        "bullets": [
          "7-Day Full Free Trial starts automatically, then continues on Free Forever (3 folders, 5 prompts, search, MD export & JSON backup). Pro ({{price_mo}}/month or {{price_yr}}/year, save 37%) unlocks unlimited folders, subfolders, auto-rules, prompt chains, and PDF/ZIP export.",
          "Troubleshooting: If indexing asks for a supported tab, refresh the AI page once. For PDF export, allow pop-ups if blocked.",
          "WCAG 2.1 AA compliant: full keyboard navigation, screen-reader ARIA labels, high-contrast dark mode, RTL Arabic, and reduced-motion support.",
          "Themes & License Activation: Click the header ◐ / ☀ / ☾ icon to cycle System, Light, and Dark themes. Enter a Pro license key in Upgrade to unlock all features (validated keys work offline for up to 21 days)."
        ]
      }
    ]
  },
  "zh_CN": {
    "skipLink": "跳至指南正文",
    "tocTitle": "目录",
    "offlineBadge": "v1.8.8 · 离线指南",
    "ariaToc": "指南章节",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. 快速上手与自动保存",
        "bullets": [
          "在 Chrome 工具栏固定 AI 聊天整理器，然后打开 chatgpt.com、claude.ai、gemini.google.com、grok.com 或 copilot.microsoft.com（已打开的标签页请刷新一次）。",
          "点击工具栏图标、页面右下角悬浮按钮「整理器」，或按 Alt+Shift+O 打开侧边栏。",
          "AI 回复生成完毕数秒后，扩展会自动将最新对话收录到本地索引。",
          "随时可点击「+ 收录对话」、悬浮按钮「保存对话」或按 Alt+Shift+S 手动保存。",
          "点击悬浮按钮下方的「–」可将其折叠为紧凑的「+」按钮。"
        ]
      },
      {
        "id": "folders",
        "title": "2. 文件夹、置顶与撤销",
        "bullets": [
          "点击「+ 文件夹」创建彩色文件夹，并在对话卡片的下拉菜单中分配文件夹。",
          "点击文件夹标签（全部、未分类或自定义文件夹），并可结合平台筛选器（ChatGPT、Claude、Gemini、Grok、Copilot、Perplexity、DeepSeek、Mistral、Poe）过滤。",
          "点击「置顶」将重要对话固定在顶部；使用排序菜单按更新时间、最早、标题或消息数排序。",
          "误删对话、文件夹或提示词时，可立即点击底部状态栏的「撤销」恢复。",
          "嵌套子文件夹与自动规则（专业版）：在「+ 文件夹」中选择父文件夹即可建立层级（点击父文件夹自动包含子文件夹）；点击「自动规则」可按关键词自动归类新对话或一键整理未分类对话。",
          "批量操作：勾选多个对话卡片（或点击「全选当前」）即可批量移动至文件夹、批量导出或批量删除（支持一键撤销）。",
          "对话内消息书签与缩略导航图（★）：在 ChatGPT、Claude、Gemini、Grok、Copilot、Perplexity、DeepSeek、Mistral、Poe、Perplexity、DeepSeek、Mistral 或 Poe 页面（或离线阅读器）中悬停任意消息可点击 ☆/★ 收藏重点回复，并通过右侧交互式导航图一键跳转。",
          "当前 AI 智能置顶排序：当你在浏览器中打开 ChatGPT、Claude、Gemini、Grok、Copilot、Perplexity、DeepSeek、Mistral、Poe、Perplexity、DeepSeek、Mistral 或 Poe 时，ThreadVault 会自动将该 AI 相关的文件夹与对话置顶显示（可在「筛选」中开关）。"
        ]
      },
      {
        "id": "search",
        "title": "3. 全文搜索与高级筛选",
        "intro": "搜索框会同时扫描对话标题和所有已收录消息正文，并在预览片段中高亮匹配词。",
        "table": {
          "headers": [
            "目标",
            "示例查询"
          ],
          "rows": [
            [
              "多词任意顺序匹配",
              "部署 数据库 迁移"
            ],
            [
              "按 AI 平台筛选",
              "platform:claude 正则"
            ],
            [
              "按文件夹名称筛选",
              "in:编程 接口"
            ],
            [
              "组合平台、文件夹与关键词",
              "platform:gemini in:研究 总结"
            ]
          ]
        },
        "bullets": [
          "筛选面板与快捷标签：点击「筛选」展开平台、文件夹与排序下拉框；点击顶部已选筛选标签上的 × 可一键清除对应条件。"
        ]
      },
      {
        "id": "prompts",
        "title": "4. 提示词库与 / 斜杠命令",
        "bullets": [
          "在「提示词库」中点击「+ 提示词」，使用 {{变量}} 占位符（如 {{语言}}、{{代码}}）保存常用模板。",
          "点击「插入」直接填入当前 AI 输入框，或点击「复制」到剪贴板。",
          "在 ChatGPT、Claude、Gemini、Grok、Copilot、Perplexity、DeepSeek、Mistral、Poe、Perplexity、DeepSeek、Mistral 或 Poe 输入框直接键入 / 即可唤出提示词自动补全菜单。",
          "使用 ↑/↓ 选择，按 Enter 或 Tab 插入，按 Esc 关闭；包含 {{变量}} 的模板会自动弹出填写框。",
          "提示词工作流（专业版）：切换至「提示词工作流」创建带共享 {{变量}} 的多步骤流程，点击「运行链」即可按步骤依次插入到对话中。"
        ]
      },
      {
        "id": "export",
        "title": "5. 导出（MD/PDF/ZIP 含媒体）与离线阅读",
        "bullets": [
          "离线阅读器：点击对话标题或「阅读」即可在侧边栏离线浏览完整排版；点击 ↗ 在新标签页打开原对话。",
          "在离线阅读器中，可直接点击「保存到云端硬盘 (.md)」或「保存到云端硬盘 (.zip)」将当前对话上传至 ThreadVault 文件夹。",
          "跨模型对话接力（⇄）：点击任意对话卡片上的 ⇄、离线阅读器或「导出与备份」中的接力按钮，即可将完整或精简上下文转交至 ChatGPT、Claude、Gemini、Grok、Copilot、Perplexity、DeepSeek、Mistral、Poe、Perplexity、DeepSeek、Mistral 或 Poe，自动打开目标页面并填入提示词。"
        ],
        "table": {
          "headers": [
            "格式",
            "适用场景",
            "包含内容"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion、Obsidian、GitHub",
              "保留标题、表格、列表、链接、粗斜体及带语言标注的代码块。"
            ],
            [
              "PDF",
              "分享与打印归档",
              "打开排版整洁的打印视图，在打印对话框中选择「另存为 PDF」。"
            ],
            [
              "ZIP（含媒体）",
              "含图与附件的完整归档",
              "chat.md、独立 chat.html、metadata.json、media/（图片/SVG/音视频）及 attachments/（AI 生成的文件与 ZIP）。"
            ],
            [
              "批量导出",
              "项目汇总文档",
              "将当前文件夹或搜索结果中的所有对话合并为一个带目录的 Markdown 文件。"
            ]
          ]
        },
        "tip": "提示：导出带会话保护图片或附件的 ZIP 时，请先保持该对话在当前活动标签页打开。"
      },
      {
        "id": "backup",
        "title": "6. 备份、恢复与本地隐私",
        "bullets": [
          "数据默认只保存在你的设备上，除非你选择发送，否则不会上传。",
          "点击「备份 JSON」将整个工作区导出为单个可移植文件。",
          "点击「恢复 JSON」时可选择「与现有数据合并」或「全部替换」。",
          "Google Drive（可选）：在“导出与备份”中连接。导出和备份会保存到你 Drive 中的 ThreadVault 文件夹；ThreadVault 只能访问它自己创建的文件。",
          "为 Drive 备份设置密码短语即可加密（AES-256-GCM）。不设置则为明文，忘记密码短语将无法恢复。",
          "点击「归档统计」中的「完整报告 ↗」可查看已保存对话数、平台与文件夹分布、存储占用、最近备份时间及套餐限额，并支持导出 Markdown 或打印 PDF。"
        ]
      },
      {
        "id": "report",
        "title": "7. 工作区分析与完整报告",
        "intro": "「归档统计」卡片实时显示最近备份时间与套餐限额；点击「完整报告 ↗」可查看工作区的全面分析：",
        "bullets": [
          "导出与分享：在完整报告弹窗中可点击「复制报告 (.MD)」、「下载 .MD」或「打印 / PDF」保存或分享统计报告。"
        ],
        "table": {
          "headers": [
            "报告模块",
            "分析内容"
          ],
          "rows": [
            [
              "套餐与使用限额",
              "当前套餐状态、文件夹与提示词配额进度条（免费版 3 个文件夹 / 5 条提示词，专业版无限制）、子文件夹、启用/总自动规则数、提示词工作流与 Google 云端硬盘状态。"
            ],
            [
              "归档与存储概览",
              "已保存对话数、总消息数、平均消息数/对话、本地存储实际占用字节数、媒体与附件数、已置顶与未分类对话数。"
            ],
            [
              "备份与活动记录",
              "最近本地 JSON 备份、最近 Google 云端硬盘备份、最近恢复记录、最新索引对话与最早归档对话的时间戳。"
            ],
            [
              "平台与文件夹分布",
              "ChatGPT、Claude、Gemini、Grok、Copilot、Perplexity、DeepSeek、Mistral、Poe 的占比进度条，以及各文件夹（含子文件夹路径）的对话数量统计。"
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. 快捷键、主题与试用说明",
        "table": {
          "headers": [
            "快捷键",
            "功能"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "打开 AI 聊天整理器侧边栏"
            ],
            [
              "Alt + Shift + S",
              "保存并收录当前活动对话"
            ],
            [
              "/（输入框内）",
              "唤出内联提示词自动补全"
            ],
            [
              "← / → / Home / End",
              "使用键盘切换侧边栏标签页"
            ],
            [
              "Esc",
              "关闭弹窗或 / 提示词菜单"
            ]
          ]
        },
        "bullets": [
          "安装即享 7 天全功能免费试用，到期后自动切换为永久免费版（3 个文件夹、5 条提示词、全文搜索、MD 导出与 JSON 备份）。专业版（{{price_mo}}/月 或 {{price_yr}}/年，省 37%）解锁无限文件夹、子文件夹、自动规则、提示词链与 PDF/ZIP 导出。",
          "故障排除：若提示未检测到支持页面，请刷新 AI 网页一次；若无法打开 PDF 窗口，请允许弹出窗口。",
          "符合 WCAG 2.1 AA 无障碍标准：支持完整键盘导航、屏幕阅读器 ARIA 标签、高对比度深色主题及减少动态效果。",
          "外观主题与密钥激活：点击顶部 ◐ / ☀ / ☾ 图标可切换「跟随系统 / 浅色 / 深色」主题。在「升级」中输入专业版许可证密钥即可激活（已验证密钥支持最长 21 天离线使用）。"
        ]
      }
    ]
  },
  "es": {
    "skipLink": "Ir a la guía",
    "tocTitle": "Contenido",
    "offlineBadge": "v1.8.8 · Guía sin conexión",
    "ariaToc": "Secciones de la guía",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Inicio rápido y autoguardado",
        "bullets": [
          "Fija ThreadVault en Chrome y abre chatgpt.com, claude.ai, gemini.google.com, grok.com o copilot.microsoft.com (recarga una vez las pestañas ya abiertas).",
          "Abre el panel lateral desde el icono de Chrome, el botón flotante Organizador o con Alt+Shift+O.",
          "Las conversaciones se indexan automáticamente unos segundos después de que la IA termina de responder.",
          "Guarda manualmente en cualquier momento con + Indexar Chat, Guardar chat o Alt+Shift+S.",
          "Pulsa – debajo de los botones flotantes para plegarlos en un botón compacto +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Carpetas, fijar y deshacer",
        "bullets": [
          "Pulsa + Carpeta para crear carpetas con color y asigna chats desde el menú de cada tarjeta.",
          "Filtra por carpeta (Todos, Sin carpeta, personalizadas) y combínalo con el filtro de plataforma (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Usa Fijar para mantener hilos clave arriba y el menú de orden para ordenar por fecha, título o cantidad de mensajes.",
          "¿Borraste algo por error? Pulsa Deshacer en la barra inferior al instante.",
          "Subcarpetas anidadas y Reglas automáticas (Pro): elige una Carpeta padre en + Carpeta para crear jerarquías (al abrir una carpeta padre se incluyen sus subcarpetas) y usa Reglas para clasificar chats automáticamente por palabras clave.",
          "Acciones masivas: marca varias tarjetas de chat (o pulsa Seleccionar todo) para Mover a una carpeta, Exportar o Eliminar en lote con Deshacer.",
          "Marcadores de mensajes y minimapa (★): pasa el cursor sobre cualquier mensaje en ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe (o en el Lector offline) para marcar respuestas clave con ☆/★ y saltar por el minimapa lateral.",
          "Orden automático según la IA abierta: al abrir ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe, ThreadVault coloca arriba las carpetas y chats de esa IA (configurable en Filtros)."
        ]
      },
      {
        "id": "search",
        "title": "3. Búsqueda de texto completo y filtros",
        "intro": "La búsqueda analiza títulos y todos los mensajes indexados, resaltando coincidencias en los fragmentos.",
        "table": {
          "headers": [
            "Objetivo",
            "Ejemplo"
          ],
          "rows": [
            [
              "Varias palabras en cualquier orden",
              "docker postgres migración"
            ],
            [
              "Filtrar por plataforma IA",
              "platform:claude expresión"
            ],
            [
              "Filtrar por carpeta",
              "in:código api"
            ],
            [
              "Combinar plataforma, carpeta y texto",
              "platform:gemini in:investigación resumen"
            ]
          ]
        },
        "bullets": [
          "Panel de filtros y etiquetas activas: pulsa Filtros para desplegar plataforma, carpeta y orden, y pulsa × en cualquier chip activo para quitarlo al instante."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Biblioteca de prompts y comando /",
        "bullets": [
          "En Prompts, pulsa + Prompt para guardar plantillas con variables {{variable}} (ej. {{lenguaje}}, {{código}}).",
          "Pulsa Insertar para pegar directamente en el chat activo o Copiar para el portapapeles.",
          "Escribe / en el cuadro de ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe para abrir el autocompletado de prompts.",
          "Navega con ↑/↓, confirma con Enter o Tab y cierra con Esc. Las plantillas con {{variables}} abren un formulario rápido.",
          "Cadenas de prompts (Pro): cambia a Cadenas para crear flujos multipaso con {{variables}} compartidas y pulsa Ejecutar para insertar cada paso en orden."
        ]
      },
      {
        "id": "export",
        "title": "5. Exportar (MD, PDF, ZIP + Media) y lectura offline",
        "bullets": [
          "Lector offline: pulsa cualquier título o Leer para consultar chats sin conexión; pulsa ↗ para abrir la URL original.",
          "Dentro del Lector offline, usa Guardar en Drive (.md) o Guardar en Drive (.zip) para subir esa conversación directamente a tu carpeta ThreadVault en Google Drive.",
          "Transferencia entre modelos IA (⇄): pulsa ⇄ en cualquier chat, en el Lector offline o en Exportar y respaldo para llevar el contexto completo o compacto a ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe con inserción automática."
        ],
        "table": {
          "headers": [
            "Formato",
            "Ideal para",
            "Qué incluye"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Encabezados, tablas, listas, enlaces, negritas/cursivas y bloques de código con lenguaje."
            ],
            [
              "PDF",
              "Compartir e imprimir",
              "Vista limpia lista para imprimir: elige Guardar como PDF."
            ],
            [
              "ZIP (+ Media)",
              "Archivo completo con medios",
              "chat.md, chat.html independiente, metadata.json, media/ (imágenes, SVG, audio, video) y attachments/ (archivos y ZIPs generados)."
            ],
            [
              "Exportar vista",
              "Documentación de proyecto",
              "Agrupa todos los chats visibles en un solo archivo Markdown con índice."
            ]
          ]
        },
        "tip": "Consejo: Ejecuta Exportar a .ZIP (+ Media) con la conversación abierta en la pestaña activa para incluir archivos protegidos por sesión."
      },
      {
        "id": "backup",
        "title": "6. Respaldo, restauración y privacidad",
        "bullets": [
          "Tus datos se quedan en tu dispositivo salvo que decidas enviarlos. Nada se sube automáticamente.",
          "Usa Respaldar JSON para descargar una copia completa de carpetas, chats y prompts.",
          "Al restaurar JSON puedes elegir Combinar con existentes o Reemplazar todo.",
          "Google Drive (opcional): conéctalo en Exportar y copia de seguridad. Las exportaciones y copias se guardan en una carpeta ThreadVault de tu Drive; ThreadVault solo ve los archivos que crea.",
          "Añade una frase de contraseña para cifrar las copias en Drive (AES-256-GCM). Sin ella, el archivo es texto plano y una frase olvidada no se puede recuperar.",
          "Pulsa Informe completo ↗ en Estadísticas para revisar el total de chats, desglose por plataforma/carpeta, espacio usado, últimos respaldos y límites del plan, o exportarlo en .MD o PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Informe y análisis del espacio",
        "intro": "Estadísticas muestra de un vistazo la última copia y el límite de tu plan. Pulsa Informe completo ↗ para abrir el análisis detallado:",
        "bullets": [
          "Exportar y compartir: pulsa Copiar informe (.MD), Descargar .MD o Imprimir / PDF dentro del diálogo para guardar o compartir tu resumen."
        ],
        "table": {
          "headers": [
            "Sección del informe",
            "Qué analiza"
          ],
          "rows": [
            [
              "Plan y límites de uso",
              "Plan activo, barras de cuota de carpetas y prompts (3 carpetas / 5 prompts en Gratis vs. Ilimitado en Pro), subcarpetas, reglas activas/totales, cadenas y estado de Google Drive."
            ],
            [
              "Resumen de archivo y almacenamiento",
              "Chats guardados, mensajes totales, promedio por chat, bytes reales en chrome.storage.local, archivos/multimedia, chats fijados y sin carpeta."
            ],
            [
              "Estado de copias y actividad",
              "Fechas exactas del último respaldo JSON local, último respaldo en Google Drive, última restauración, último chat indexado y chat más antiguo."
            ],
            [
              "Desglose por plataforma y carpeta",
              "Barras de porcentaje entre ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral y Poe, además del conteo de chats por carpeta y subcarpeta."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Atajos, temas y prueba gratuita",
        "table": {
          "headers": [
            "Atajo",
            "Acción"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Abrir panel lateral"
            ],
            [
              "Alt + Shift + S",
              "Guardar e indexar chat activo"
            ],
            [
              "/ (en el chat)",
              "Autocompletar prompts"
            ],
            [
              "← / → / Home / End",
              "Cambiar pestañas del panel con teclado"
            ],
            [
              "Esc",
              "Cerrar ventanas o el menú /"
            ]
          ]
        },
        "bullets": [
          "Incluye 7 días de prueba completa gratis y luego continúa en Gratis para siempre (3 carpetas, 5 prompts, búsqueda, .MD y JSON). Pro ({{price_mo}}/mes o {{price_yr}}/año, ahorra 37%) desbloquea carpetas ilimitadas, subcarpetas, reglas, cadenas y PDF/ZIP.",
          "Solución: si no detecta la página, recarga la pestaña de IA una vez; para PDF, permite ventanas emergentes.",
          "Compatible con WCAG 2.1 AA: navegación completa por teclado, ARIA, alto contraste y preferencia de movimiento reducido.",
          "Temas y activación Pro: pulsa el icono ◐ / ☀ / ☾ en la cabecera para alternar entre Sistema, Claro y Oscuro. Introduce tu clave de licencia en Actualizar para activar Pro (válida sin conexión hasta 21 días)."
        ]
      }
    ]
  },
  "ar": {
    "skipLink": "تخطي إلى الدليل",
    "tocTitle": "المحتويات",
    "offlineBadge": "v1.8.8 · دليل بلا إنترنت",
    "ariaToc": "أقسام الدليل",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. البدء السريع والحفظ التلقائي",
        "bullets": [
          "ثبّت الإضافة في شريط Chrome، ثم افتح chatgpt.com أو claude.ai أو gemini.google.com أو grok.com أو copilot.microsoft.com (حدّث الصفحة مرة واحدة إذا كانت مفتوحة مسبقاً).",
          "افتح اللوحة الجانبية من أيقونة الإضافة أو زر المنظم العائم أو بالاختصار Alt+Shift+O.",
          "تُفهرَس المحادثات تلقائياً بعد انتهاء الذكاء الاصطناعي من الكتابة ببضع ثوانٍ.",
          "احفظ يدوياً في أي وقت عبر + فهرسة المحادثة أو حفظ المحادثة أو Alt+Shift+S.",
          "اضغط – أسفل الأزرار العائمة لطيّها إلى زر + صغير."
        ]
      },
      {
        "id": "folders",
        "title": "2. المجلدات والتثبيت والتراجع",
        "bullets": [
          "اضغط + مجلد لإنشاء مجلدات ملونة وتصنيف المحادثات من قائمة كل بطاقة.",
          "صفّ المحادثات حسب المجلد والمنصة (ChatGPT وClaude وGemini وGrok وCopilot وPerplexity وDeepSeek وMistral وPoe).",
          "استخدم تثبيت لإبقاء المحادثات المهمة في الأعلى، وقائمة الفرز للترتيب حسب التاريخ أو العنوان أو عدد الرسائل.",
          "هل حذفت شيئاً بالخطأ؟ اضغط تراجع في شريط الحالة السفلي فوراً.",
          "المجلدات الفرعية والقواعد التلقائية (Pro): اختر مجلداً رئيسياً داخل + مجلد لبناء تسلسل هرمي، واستخدم القواعد لفرز المحادثات غير المصنفة تلقائياً بالكلمات المفتاحية.",
          "إجراءات جماعية: حدّد عدة بطاقات محادثة (أو اضغط تحديد الكل) لنقلها إلى مجلد أو تصديرها أو حذفها دفعة واحدة مع إمكانية التراجع.",
          "الإشارات المرجعية للرسائل والخريطة المصغّرة (★): مرّر المؤشر فوق أي رسالة في ChatGPT أو Claude أو Gemini أو Grok أو Copilot أو Perplexity أو DeepSeek أو Mistral أو Poe (أو داخل القارئ بلا إنترنت) لتمييزها بـ ☆/★ والتنقل السريع عبر الخريطة الجانبية.",
          "الترتيب التلقائي حسب الذكاء المفتوح: عند فتح ChatGPT أو Claude أو Gemini أو Grok أو Copilot أو Perplexity أو DeepSeek أو Mistral أو Poe، يضع ThreadVault المجلدات والمحادثات الخاصة به في المقدمة تلقائياً (يمكن التحكم به من الفلاتر)."
        ]
      },
      {
        "id": "search",
        "title": "3. البحث النصي الكامل والفلاتر",
        "intro": "يبحث الشريط في العناوين وكل نصوص الرسائل المفهرسة مع تمييز الكلمات المطابقة.",
        "table": {
          "headers": [
            "الهدف",
            "مثال للبحث"
          ],
          "rows": [
            [
              "مطابقة عدة كلمات بأي ترتيب",
              "خادم قاعدة بيانات ترحيل"
            ],
            [
              "التصفية حسب المنصة",
              "platform:claude نص"
            ],
            [
              "التصفية حسب اسم المجلد",
              "in:برمجة واجهة"
            ],
            [
              "الجمع بين المنصة والمجلد والكلمات",
              "platform:gemini in:بحث ملخص"
            ]
          ]
        },
        "bullets": [
          "لوحة الفلاتر والشارات النشطة: اضغط الفلاتر لإظهار خيارات المنصة والمجلد والفرز، واضغط × على أي شارة نشطة لإزالتها فوراً."
        ]
      },
      {
        "id": "prompts",
        "title": "4. مكتبة القوالب وأوامر /",
        "bullets": [
          "افتح مكتبة القوالب واضغط + قالب لحفظ قوالب تحتوي على متغيرات مثل {{اللغة}} و{{الكود}}.",
          "اضغط إدراج للصق القالب مباشرة في مربع الدردشة النشط، أو نسخ لحفظه في الحافظة.",
          "اكتب / مباشرة داخل مربع الدردشة لفتح قائمة القوالب التلقائية.",
          "تنقّل بـ ↑/↓ واختر بـ Enter أو Tab وأغلق بـ Esc.",
          "سلاسل القوالب (Pro): انتقل إلى سلاسل القوالب لإنشاء مسارات متعددة الخطوات مع {{متغيرات}} مشتركة، ثم اضغط تشغيل السلسلة لإدراج كل خطوة بالترتيب."
        ]
      },
      {
        "id": "export",
        "title": "5. التصدير (MD وPDF وZIP + الوسائط) والقراءة بلا إنترنت",
        "bullets": [
          "القارئ بلا إنترنت: اضغط عنوان أي محادثة أو قراءة لعرضها داخل اللوحة، واضغط ↗ لفتح الرابط الأصلي.",
          "داخل القارئ بلا إنترنت، استخدم حفظ في Drive (.md) أو حفظ في Drive (.zip) لرفع المحادثة مباشرة إلى مجلد ThreadVault على Google Drive.",
          "نقل المحادثة بين النماذج (⇄): اضغط ⇄ على أي بطاقة محادثة أو داخل القارئ بلا إنترنت لنقل السياق الكامل أو المختصر إلى ChatGPT أو Claude أو Gemini أو Grok أو Copilot أو Perplexity أو DeepSeek أو Mistral أو Poe مع إدراج تلقائي."
        ],
        "table": {
          "headers": [
            "الصيغة",
            "الأفضل لـ",
            "ما تتضمنه"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion وObsidian وGitHub",
              "العناوين والجداول والقوائم والروابط وكتل الأكواد."
            ],
            [
              "PDF",
              "المشاركة والطباعة",
              "صفحة مهيأة للطباعة — اختر حفظ بتنسيق PDF."
            ],
            [
              "ZIP (+ الوسائط)",
              "أرشفة كاملة مع الملفات",
              "chat.md وchat.html وmetadata.json ومجلد media/ (صور وصوت وفيديو وSVG) ومجلد attachments/ (ملفات وZIP من الذكاء الاصطناعي)."
            ],
            [
              "تصدير العرض",
              "توثيق مشروع كامل",
              "يجمع كل المحادثات الظاهرة في ملف Markdown واحد مع فهرس."
            ]
          ]
        },
        "tip": "تلميح: نفّذ تصدير ZIP أثناء فتح المحادثة في التبويب النشط لضمان حفظ الصور والملفات المحمية بالجلسة."
      },
      {
        "id": "backup",
        "title": "6. النسخ الاحتياطي والاستعادة والخصوصية",
        "bullets": [
          "تبقى بياناتك على جهازك ما لم تقرر إرسالها، ولا يُرفع شيء تلقائياً.",
          "استخدم نسخ احتياطي JSON لحفظ كل مجلداتك ومحادثاتك وقوالبك.",
          "عند الاستعادة اختر الدمج مع الموجود أو استبدال الكل.",
          "Google Drive (اختياري): اربطه من «التصدير والنسخ الاحتياطي». تُحفظ الملفات والنسخ في مجلد ThreadVault داخل Drive، ولا يرى ThreadVault إلا الملفات التي ينشئها.",
          "أضف عبارة مرور لتشفير النسخ في Drive (AES-256-GCM). بدونها يكون الملف نصاً عادياً، ولا يمكن استرداد عبارة مرور منسية.",
          "اضغط التقرير الكامل ↗ في إحصاءات الأرشيف لعرض عدد المحادثات والتوزيع حسب المنصة والمجلد ومساحة التخزين وآخر نسخ احتياطي وحدود الخطة، أو تصديره كـ Markdown أو PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. تقرير وتحليل مساحة العمل",
        "intro": "تعرض إحصاءات الأرشيف وقت آخر نسخة احتياطية وحدود خطتك مباشرة. اضغط التقرير الكامل ↗ لعرض تحليل شامل:",
        "bullets": [
          "تصدير ومشاركة التقرير: اضغط نسخ التقرير (.MD) أو تنزيل .MD أو طباعة / PDF لحفظ ملخص مساحة العمل أو مشاركته."
        ],
        "table": {
          "headers": [
            "قسم التقرير",
            "ما يعرضه"
          ],
          "rows": [
            [
              "الخطة وحدود الاستخدام",
              "الخطة الحالية، مؤشرات استهلاك المجلدات والقوالب (3 مجلدات / 5 قوالب مجاناً مقابل غير محدود في Pro)، المجلدات الفرعية، القواعد النشطة، السلاسل وحالة Google Drive."
            ],
            [
              "نظرة عامة على الأرشيف والتخزين",
              "عدد المحادثات المحفوظة، إجمالي الرسائل، متوسط الرسائل لكل محادثة، المساحة الفعلية في chrome.storage.local، الوسائط والمرفقات، والمحادثات المثبتة وغير المصنفة."
            ],
            [
              "حالة النسخ الاحتياطي والنشاط",
              "توقيت آخر نسخة JSON محلية، آخر نسخة على Google Drive، آخر استعادة، أحدث محادثة محفوظة وأقدم محادثة."
            ],
            [
              "التوزيع حسب المنصة والمجلد",
              "نسب الاستخدام عبر ChatGPT وClaude وGemini وGrok وCopilot وPerplexity وDeepSeek وMistral وPoe، وعدد المحادثات في كل مجلد ومجلد فرعي."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. الاختصارات والمظهر والتجربة",
        "table": {
          "headers": [
            "الاختصار",
            "الإجراء"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "فتح اللوحة الجانبية"
            ],
            [
              "Alt + Shift + S",
              "حفظ وفهرسة المحادثة النشطة"
            ],
            [
              "/ (في مربع الدردشة)",
              "فتح قائمة القوالب الفورية"
            ],
            [
              "← / → / Home / End",
              "التبديل بين التبويبات بلوحة المفاتيح"
            ],
            [
              "Esc",
              "إغلاق النوافذ أو قائمة /"
            ]
          ]
        },
        "bullets": [
          "تبدأ تجربة مجانية كاملة لمدة 7 أيام تلقائياً، ثم تستمر على الخطة المجانية للأبد (3 مجلدات، 5 قوالب، البحث، MD وJSON). تفتح خطة Pro ({{price_mo}}/شهر أو {{price_yr}}/سنة) المجلدات الفرعية والقواعد التلقائية والسلاسل وتصدير PDF/ZIP بلا حدود.",
          "حل المشكلات: حدّث تبويب الدردشة مرة واحدة بعد التثبيت؛ واسمح بالنوافذ المنبثقة لطباعة PDF.",
          "متوافق مع WCAG 2.1 AA مع دعم كامل للوحة المفاتيح وقارئات الشاشة واتجاه RTL.",
          "المظهر وتفعيل الترخيص: اضغط أيقونة ◐ / ☀ / ☾ في الشريط العلوي للتبديل بين النظام والفاتح والداكن. أدخل مفتاح ترخيص Pro في الترقية لتفعيل جميع الميزات (يعمل دون إنترنت حتى 21 يوماً)."
        ]
      }
    ]
  },
  "pt_BR": {
    "skipLink": "Ir para o guia",
    "tocTitle": "Conteúdo",
    "offlineBadge": "v1.8.8 · Guia Offline",
    "ariaToc": "Seções do guia",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Início rápido e salvamento automático",
        "bullets": [
          "Fixe o ThreadVault na barra do Chrome e abra chatgpt.com, claude.ai, gemini.google.com, grok.com ou copilot.microsoft.com (atualize abas já abertas).",
          "Abra o painel lateral pelo ícone da barra, pelo botão flutuante Organizador ou com Alt+Shift+O.",
          "As conversas são indexadas automaticamente alguns segundos após o fim da resposta da IA.",
          "Salve manualmente quando quiser com + Indexar Chat, Salvar Chat ou Alt+Shift+S.",
          "Clique em – abaixo dos botões flutuantes para recolhê-los em um botão compacto +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Pastas, fixação e desfazer",
        "bullets": [
          "Clique em + Pasta para criar pastas coloridas e atribua chats pelo menu de cada cartão.",
          "Filtre por pasta (Todos, Sem pasta, personalizadas) e combine com a plataforma (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Use Fixar para manter conversas importantes no topo e o menu de ordenação para organizar por data, título ou mensagens.",
          "Excluiu algo por engano? Clique em Desfazer na barra inferior imediatamente.",
          "Subpastas aninhadas e Regras automáticas (Pro): selecione uma Pasta pai em + Pasta para criar hierarquias e use Regras para organizar chats sem pasta automaticamente por palavras-chave.",
          "Ações em lote: marque vários cards de chat (ou clique em Selecionar todos) para Mover para uma pasta, Exportar ou Excluir em massa com Desfazer.",
          "Favoritos de mensagens e minimapa (★): passe o mouse sobre qualquer mensagem no ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe (ou no Leitor offline) para marcar respostas com ☆/★ e navegar pelo minimapa lateral.",
          "Ordenação automática pela IA aberta: ao abrir ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe, o ThreadVault coloca pastas e chats dessa IA no topo automaticamente (ajustável em Filtros)."
        ]
      },
      {
        "id": "search",
        "title": "3. Busca de texto completo e filtros",
        "intro": "A busca pesquisa títulos e todas as mensagens indexadas, destacando os termos encontrados.",
        "table": {
          "headers": [
            "Objetivo",
            "Exemplo"
          ],
          "rows": [
            [
              "Várias palavras em qualquer ordem",
              "docker postgres migração"
            ],
            [
              "Filtrar por plataforma",
              "platform:claude regex"
            ],
            [
              "Filtrar por pasta",
              "in:código api"
            ],
            [
              "Combinar plataforma, pasta e texto",
              "platform:gemini in:pesquisa resumo"
            ]
          ]
        },
        "bullets": [
          "Painel de filtros e chips ativos: clique em Filtros para exibir plataforma, pasta e ordenação, e clique no × de qualquer chip ativo para limpar."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Biblioteca de prompts e comando /",
        "bullets": [
          "Em Prompts, clique em + Prompt para criar modelos com {{variavel}} (ex.: {{linguagem}}, {{código}}).",
          "Clique em Inserir para enviar ao campo de chat ativo ou Copiar para a área de transferência.",
          "Digite / diretamente no ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe para abrir o autocompletar de prompts.",
          "Navegue com ↑/↓, confirme com Enter ou Tab e feche com Esc.",
          "Cadeias de prompts (Pro): alterne para Cadeias para criar fluxos em etapas com {{variaveis}} compartilhadas e clique em Executar para inserir cada passo em ordem."
        ]
      },
      {
        "id": "export",
        "title": "5. Exportar (MD, PDF, ZIP + Mídia) e leitura offline",
        "bullets": [
          "Leitor offline: clique no título ou em Ler para ver chats formatados sem internet; clique em ↗ para abrir a URL original.",
          "No Leitor offline, clique em Salvar no Drive (.md) ou Salvar no Drive (.zip) para enviar a conversa direto para a pasta ThreadVault no Google Drive.",
          "Transferência entre Modelos IA (⇄): clique em ⇄ em qualquer card de chat, no Leitor offline ou em Exportar e Backup para enviar o contexto completo ou compacto para ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe com inserção automática."
        ],
        "table": {
          "headers": [
            "Formato",
            "Melhor para",
            "O que inclui"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Títulos, tabelas, listas, links, negrito/itálico e blocos de código."
            ],
            [
              "PDF",
              "Compartilhar e imprimir",
              "Visual limpo para impressão — escolha Salvar como PDF."
            ],
            [
              "ZIP (+ Mídia)",
              "Arquivo completo com arquivos",
              "chat.md, chat.html offline, metadata.json, media/ (imagens, SVGs, áudio, vídeo) e attachments/ (arquivos e ZIPs da IA)."
            ],
            [
              "Exportar visão",
              "Documentação de projeto",
              "Agrupa todos os chats visíveis em um único Markdown com sumário."
            ]
          ]
        },
        "tip": "Dica: Execute Exportar para .ZIP (+ Mídia) com a conversa aberta na aba ativa para incluir mídias protegidas pela sessão."
      },
      {
        "id": "backup",
        "title": "6. Backup, restauração e privacidade",
        "bullets": [
          "Seus dados ficam no seu dispositivo, a menos que você decida enviá-los. Nada é enviado automaticamente.",
          "Use Backup JSON para salvar todas as pastas, chats e prompts.",
          "Em Restaurar JSON, escolha Mesclar com existentes ou Substituir tudo.",
          "Google Drive (opcional): conecte em Exportar e Backup. Exportações e backups vão para uma pasta ThreadVault no seu Drive; o ThreadVault só vê os arquivos que cria.",
          "Adicione uma senha para criptografar os backups no Drive (AES-256-GCM). Sem ela, o arquivo fica em texto simples, e uma senha esquecida não pode ser recuperada.",
          "Clique em Relatório completo ↗ nas Estatísticas para ver total de chats, divisão por plataforma/pasta, armazenamento, últimos backups e limites do plano, ou exportar em .MD ou PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Relatório e Análise do Workspace",
        "intro": "As Estatísticas mostram o último backup e o limite do plano. Clique em Relatório completo ↗ para abrir a análise completa:",
        "bullets": [
          "Exportar e compartilhar: clique em Copiar Relatório (.MD), Baixar .MD ou Imprimir / PDF para salvar ou compartilhar o resumo."
        ],
        "table": {
          "headers": [
            "Seção do Relatório",
            "O que analisa"
          ],
          "rows": [
            [
              "Plano e Limites de Uso",
              "Plano ativo, barras de cota de pastas e prompts (3 pastas / 5 prompts no Grátis vs. Ilimitado no Pro), subpastas, regras ativas/totais, cadeias e status do Google Drive."
            ],
            [
              "Visão Geral do Arquivo e Armazenamento",
              "Chats salvos, total de mensagens, média por chat, bytes usados no chrome.storage.local, mídia e anexos, chats fixados e sem pasta."
            ],
            [
              "Saúde de Backup e Atividade",
              "Datas do último backup JSON local, último backup no Google Drive, última restauração, último chat indexado e chat mais antigo."
            ],
            [
              "Distribuição por Plataforma e Pasta",
              "Barras percentuais entre ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral e Poe, além da contagem por pasta e subpasta."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Atalhos, Temas e Teste Grátis",
        "table": {
          "headers": [
            "Atalho",
            "Ação"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Abrir painel lateral"
            ],
            [
              "Alt + Shift + S",
              "Salvar e indexar chat ativo"
            ],
            [
              "/ (no campo de chat)",
              "Abrir autocompletar de prompts"
            ],
            [
              "← / → / Home / End",
              "Alternar abas do painel pelo teclado"
            ],
            [
              "Esc",
              "Fechar modais ou o menu /"
            ]
          ]
        },
        "bullets": [
          "Inclui 7 dias de teste completo grátis e continua no plano Grátis para sempre (3 pastas, 5 prompts, busca, .MD e JSON). O Pro ({{price_mo}}/mês ou {{price_yr}}/ano, economize 37%) desbloqueia pastas ilimitadas, subpastas, regras, cadeias e PDF/ZIP.",
          "Solução: atualize a aba da IA após instalar; permita pop-ups caso o PDF não abra.",
          "Compatível com WCAG 2.1 AA: navegação completa por teclado, ARIA, alto contraste e movimento reduzido.",
          "Temas e ativação Pro: clique no ícone ◐ / ☀ / ☾ no topo para alternar entre Sistema, Claro e Escuro. Insira sua chave em Upgrade para ativar o Pro (funciona offline por até 21 dias)."
        ]
      }
    ]
  },
  "fr": {
    "skipLink": "Aller au guide",
    "tocTitle": "Sommaire",
    "offlineBadge": "v1.8.8 · Guide hors ligne",
    "ariaToc": "Sections du guide",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Démarrage rapide et sauvegarde auto",
        "bullets": [
          "Épinglez ThreadVault dans Chrome puis ouvrez chatgpt.com, claude.ai, gemini.google.com, grok.com ou copilot.microsoft.com (actualisez les onglets déjà ouverts).",
          "Ouvrez le panneau latéral via l'icône, le bouton flottant Organisateur ou Alt+Shift+O.",
          "Les discussions s'indexent automatiquement quelques secondes après la fin de la réponse de l'IA.",
          "Enregistrez manuellement à tout moment avec + Indexer, Enregistrer ou Alt+Shift+S.",
          "Cliquez sur – sous les boutons flottants pour les replier en un bouton +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Dossiers, épinglage et annulation",
        "bullets": [
          "Cliquez sur + Dossier pour créer des dossiers colorés et classer chaque discussion.",
          "Filtrez par dossier (Tous, Non classés, personnalisés) et par plateforme (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Utilisez Épingler pour garder vos fils importants en haut et le tri par date, titre ou nombre de messages.",
          "Suppression accidentelle ? Cliquez immédiatement sur Annuler dans la barre inférieure.",
          "Sous-dossiers et Règles automatiques (Pro) : choisissez un Dossier parent dans + Dossier pour créer une hiérarchie et utilisez Règles pour classer automatiquement les discussions par mots-clés.",
          "Actions groupées : cochez plusieurs discussions (ou cliquez sur Tout sélectionner) pour Déplacer, Exporter ou Supprimer en lot avec Annuler.",
          "Marque-pages de messages et minicarte (★) : survolez un message sur ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe (ou dans le Lecteur hors ligne) pour le marquer avec ☆/★ et naviguer via la minicarte latérale.",
          "Tri automatique selon l'IA ouverte : lorsque vous ouvrez ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe, ThreadVault place en tête les dossiers et discussions liés à cette IA (réglable dans Filtres)."
        ]
      },
      {
        "id": "search",
        "title": "3. Recherche plein texte et filtres",
        "intro": "La recherche parcourt les titres et tous les messages indexés en surlignant les correspondances.",
        "table": {
          "headers": [
            "Objectif",
            "Exemple"
          ],
          "rows": [
            [
              "Plusieurs mots dans tout ordre",
              "docker postgres migration"
            ],
            [
              "Filtrer par plateforme IA",
              "platform:claude regex"
            ],
            [
              "Filtrer par dossier",
              "in:code api"
            ],
            [
              "Combiner plateforme, dossier et mots",
              "platform:gemini in:recherche résumé"
            ]
          ]
        },
        "bullets": [
          "Panneau de filtres et puces actives : cliquez sur Filtres pour afficher plateforme, dossier et tri, et cliquez sur × sur une puce active pour la retirer."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Prompts et commandes /",
        "bullets": [
          "Dans Prompts, cliquez sur + Prompt pour enregistrer des modèles avec {{variable}} (ex. {{langage}}, {{code}}).",
          "Cliquez sur Insérer pour coller dans la zone de chat active, ou Copier.",
          "Tapez / directement dans ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe pour afficher vos prompts.",
          "Naviguez avec ↑/↓, validez avec Entrée ou Tab, fermez avec Échap.",
          "Chaînes de prompts (Pro) : passez à Chaînes pour créer des flux multi-étapes avec {{variables}} partagées, puis cliquez sur Lancer pour insérer chaque étape dans l'ordre."
        ]
      },
      {
        "id": "export",
        "title": "5. Export (MD, PDF, ZIP + Médias) et lecture hors ligne",
        "bullets": [
          "Lecteur hors ligne : cliquez sur un titre ou Lire pour consulter vos discussions sans connexion ; ↗ rouvre l'URL d'origine.",
          "Dans le Lecteur hors ligne, utilisez Enregistrer sur Drive (.md) ou (.zip) pour envoyer la discussion directement dans votre dossier ThreadVault.",
          "Transfert inter-modèles IA (⇄) : cliquez sur ⇄ sur une discussion, dans le Lecteur hors ligne ou dans Export et sauvegarde pour transférer le contexte complet ou compact vers ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ou Poe avec insertion automatique."
        ],
        "table": {
          "headers": [
            "Format",
            "Idéal pour",
            "Contenu inclus"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Titres, tableaux, listes, liens, mise en forme et blocs de code."
            ],
            [
              "PDF",
              "Partage et impression",
              "Vue prête à imprimer — choisissez Enregistrer au format PDF."
            ],
            [
              "ZIP (+ Médias)",
              "Archive complète",
              "chat.md, chat.html autonome, metadata.json, media/ (images, SVG, audio, vidéo) et attachments/ (fichiers et ZIP générés)."
            ],
            [
              "Exporter vue",
              "Documentation projet",
              "Regroupe tous les chats filtrés dans un seul Markdown avec sommaire."
            ]
          ]
        },
        "tip": "Astuce : lancez l'export .ZIP (+ Médias) lorsque la discussion est ouverte dans l'onglet actif pour récupérer les médias protégés."
      },
      {
        "id": "backup",
        "title": "6. Sauvegarde, restauration et confidentialité",
        "bullets": [
          "Vos données restent sur votre appareil, sauf si vous décidez de les envoyer. Rien n'est envoyé automatiquement.",
          "Sauvegarder JSON exporte dossiers, chats et prompts dans un seul fichier.",
          "Restaurer JSON permet de Fusionner ou Tout remplacer.",
          "Google Drive (facultatif) : connectez-le dans Export et sauvegarde. Les exports et sauvegardes vont dans un dossier ThreadVault de votre Drive ; ThreadVault ne voit que les fichiers qu'il crée.",
          "Ajoutez une phrase secrète pour chiffrer les sauvegardes Drive (AES-256-GCM). Sans elle, le fichier est en clair, et une phrase secrète oubliée ne peut pas être récupérée.",
          "Cliquez sur Rapport complet ↗ dans Statistiques pour consulter le nombre de discussions, la répartition par plateforme/dossier, le stockage, les sauvegardes et les limites, ou exporter en .MD ou PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Rapport et analyse de l'espace",
        "intro": "Les Statistiques affichent la dernière sauvegarde et vos limites d'offre. Cliquez sur Rapport complet ↗ pour une analyse détaillée :",
        "bullets": [
          "Exporter et partager : cliquez sur Copier le rapport (.MD), Télécharger .MD ou Imprimer / PDF pour conserver ou partager votre synthèse."
        ],
        "table": {
          "headers": [
            "Section du rapport",
            "Données analysées"
          ],
          "rows": [
            [
              "Offre et limites d'utilisation",
              "Offre active, jauges de quotas dossiers et prompts (3 dossiers / 5 prompts en Gratuit vs Illimité en Pro), sous-dossiers, règles actives/totales, chaînes et état Google Drive."
            ],
            [
              "Archive et stockage",
              "Discussions enregistrées, total des messages, moyenne par discussion, octets utilisés dans chrome.storage.local, médias/pièces jointes, épinglées et non classées."
            ],
            [
              "Sauvegardes et activité",
              "Horodatage de la dernière sauvegarde JSON locale, dernière sauvegarde Google Drive, dernière restauration, dernière discussion indexée et plus ancienne."
            ],
            [
              "Répartition par plateforme et dossier",
              "Barres de répartition entre ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral et Poe, et nombre de discussions par dossier et sous-dossier."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Raccourcis, thèmes et essai",
        "table": {
          "headers": [
            "Raccourci",
            "Action"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Ouvrir le panneau latéral"
            ],
            [
              "Alt + Shift + S",
              "Indexer la discussion active"
            ],
            [
              "/ (dans le chat)",
              "Autocomplétion des prompts"
            ],
            [
              "← / → / Home / End",
              "Changer d'onglet au clavier"
            ],
            [
              "Échap",
              "Fermer les fenêtres ou le menu /"
            ]
          ]
        },
        "bullets": [
          "Essai complet gratuit de 7 jours, puis passage automatique en Gratuit à vie (3 dossiers, 5 prompts, recherche, .MD et JSON). Pro ({{price_mo}}/mois ou {{price_yr}}/an, -37 %) débloque dossiers illimités, sous-dossiers, règles auto, chaînes et PDF/ZIP.",
          "Dépannage : actualisez l'onglet IA après installation ; autorisez les pop-ups pour l'export PDF.",
          "Conforme WCAG 2.1 AA : navigation clavier complète, ARIA, contraste élevé et réduction des animations.",
          "Thèmes et activation Pro : cliquez sur l'icône ◐ / ☀ / ☾ en haut pour alterner Système, Clair et Sombre. Saisissez votre clé de licence dans Passer à Pro (valide hors ligne jusqu'à 21 jours)."
        ]
      }
    ]
  },
  "de": {
    "skipLink": "Zur Anleitung springen",
    "tocTitle": "Inhalt",
    "offlineBadge": "v1.8.8 · Offline-Anleitung",
    "ariaToc": "Abschnitte der Anleitung",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Schnellstart & automatisches Speichern",
        "bullets": [
          "Hefte ThreadVault in Chrome an und öffne chatgpt.com, claude.ai, gemini.google.com, grok.com oder copilot.microsoft.com (bereits offene Tabs einmal neu laden).",
          "Öffne das Seitenpanel über das Symbol, den schwebenden Organizer-Button oder Alt+Shift+O.",
          "Chats werden automatisch wenige Sekunden nach Ende der KI-Antwort lokal indexiert.",
          "Manuell jederzeit über + Indexieren, Chat speichern oder Alt+Shift+S speichern.",
          "Klicke auf – unter dem Dock, um es auf ein kompaktes + einzuklappen."
        ]
      },
      {
        "id": "folders",
        "title": "2. Ordner, Anheften & Rückgängig",
        "bullets": [
          "Erstelle mit + Ordner farbige Ordner und ordne Chats über das Dropdown jeder Karte zu.",
          "Filtere nach Ordnern (Alle, Unsortiert, eigene) und Plattformen (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Hefte wichtige Threads oben an und sortiere nach Datum, Titel oder Nachrichtenanzahl.",
          "Versehentlich gelöscht? Klicke sofort auf Rückgängig in der unteren Statusleiste.",
          "Unterordner & Auto-Ordner-Regeln (Pro): Wähle unter + Ordner einen übergeordneten Ordner für Hierarchien und nutze Regeln, um unsortierte Chats automatisch nach Schlüsselwörtern einzusortieren.",
          "Sammelaktionen: Markiere mehrere Chats (oder klicke auf Alle angezeigten auswählen), um sie gesammelt zu verschieben, zu exportieren oder mit Rückgängig zu löschen.",
          "Nachrichten-Lesezeichen & Minimap (★): Fahre auf ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral oder Poe (oder im Offline-Reader) über eine Nachricht, um sie mit ☆/★ zu merken und über die Seiten-Minimap direkt dorthin zu springen.",
          "Automatische Sortierung nach aktiver KI: Wenn du ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral oder Poe öffnest, setzt ThreadVault passende Ordner und Chats automatisch nach oben (unter Filter umschaltbar)."
        ]
      },
      {
        "id": "search",
        "title": "3. Volltextsuche & Filter",
        "intro": "Die Suche durchsucht Titel und alle indexierten Nachrichten und hebt Treffer hervor.",
        "table": {
          "headers": [
            "Ziel",
            "Beispiel"
          ],
          "rows": [
            [
              "Mehrere Wörter in beliebiger Reihenfolge",
              "docker postgres migration"
            ],
            [
              "Nach KI-Plattform filtern",
              "platform:claude regex"
            ],
            [
              "Nach Ordnername filtern",
              "in:coding api"
            ],
            [
              "Plattform, Ordner & Suchbegriffe kombinieren",
              "platform:gemini in:recherche zusammenfassung"
            ]
          ]
        },
        "bullets": [
          "Filterbereich & aktive Chips: Klicke auf Filter für Plattform-, Ordner- und Sortieroptionen; ein Klick auf × entfernt einzelne aktive Filter-Chips sofort."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Prompt-Bibliothek & /Slash-Befehle",
        "bullets": [
          "Speichere unter Prompts mit + Prompt wiederverwendbare Vorlagen mit {{variable}} (z. B. {{sprache}}, {{code}}).",
          "Nutze Einfügen für direktes Einsetzen im aktiven Chat oder Kopieren.",
          "Tippe / direkt in ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral oder Poe für die Inline-Prompt-Vorschläge.",
          "Mit ↑/↓ wählen, Enter oder Tab einfügen, Esc schließen.",
          "Prompt-Ketten (Pro): Wechsle zu Prompt-Ketten für mehrstufige Workflows mit gemeinsamen {{Variablen}} und klicke auf Starten, um jeden Schritt der Reihe nach einzufügen."
        ]
      },
      {
        "id": "export",
        "title": "5. Export (MD, PDF, ZIP + Medien) & Offline-Reader",
        "bullets": [
          "Offline-Reader: Klicke auf Titel oder Lesen, um Chats offline zu lesen; ↗ öffnet die Live-URL.",
          "Im Offline-Reader kannst du Chats über Auf Drive speichern (.md) oder (.zip) direkt in deinen ThreadVault-Ordner hochladen.",
          "KI-übergreifende Chat-Übergabe (⇄): Klicke auf ⇄ auf einer Chat-Karte, im Offline-Reader oder unter Export & Backup, um den vollständigen oder kompakten Verlauf in ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral oder Poe zu öffnen und automatisch einzufügen."
        ],
        "table": {
          "headers": [
            "Format",
            "Ideal für",
            "Inhalt"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Überschriften, Tabellen, Listen, Links und Codeblöcke mit Sprach-Tag."
            ],
            [
              "PDF",
              "Teilen & Drucken",
              "Druckoptimierte Ansicht — Als PDF speichern wählen."
            ],
            [
              "ZIP (+ Medien)",
              "Komplettes Archiv",
              "chat.md, eigenständiges chat.html, metadata.json, media/ (Bilder, SVGs, Audio, Video) & attachments/ (KI-Dateien & ZIPs)."
            ],
            [
              "Ansicht exportieren",
              "Projektdokumentation",
              "Bündelt alle gefilterten Chats in einer Markdown-Datei mit Inhaltsverzeichnis."
            ]
          ]
        },
        "tip": "Tipp: Starte den .ZIP-Export bei geöffnetem Chat-Tab, damit sitzungsgeschützte Bilder und Dateien mitgespeichert werden."
      },
      {
        "id": "backup",
        "title": "6. Backup, Wiederherstellung & Datenschutz",
        "bullets": [
          "Deine Daten bleiben auf deinem Gerät, sofern du sie nicht bewusst sendest. Es wird nichts automatisch hochgeladen.",
          "JSON sichern exportiert alle Ordner, Chats und Prompts.",
          "Beim Laden kannst du Zusammenführen oder Alles ersetzen wählen.",
          "Google Drive (optional): verbinde es unter Export & Backup. Exporte und Backups landen in einem Ordner ThreadVault in deinem Drive; ThreadVault sieht nur Dateien, die es selbst erstellt.",
          "Füge eine Passphrase hinzu, um Drive-Backups zu verschlüsseln (AES-256-GCM). Ohne sie ist die Datei Klartext, und eine vergessene Passphrase lässt sich nicht wiederherstellen.",
          "Klicke unter Archivstatistik auf Gesamtbericht ↗, um Chat-Anzahl, Plattform-/Ordnerverteilung, Speicherbedarf, letzte Backups und Tariflimits einzusehen oder als .MD/PDF zu exportieren."
        ]
      },
      {
        "id": "report",
        "title": "7. Workspace-Bericht & Analyse",
        "intro": "Die Archivstatistik zeigt letztes Backup und Tariflimits auf einen Blick. Klicke auf Gesamtbericht ↗ für die vollständige Live-Auswertung:",
        "bullets": [
          "Exportieren & Teilen: Nutze Bericht kopieren (.MD), .MD herunterladen oder Drucken / PDF im Berichtsdialog."
        ],
        "table": {
          "headers": [
            "Berichtsabschnitt",
            "Erfasste Kennzahlen"
          ],
          "rows": [
            [
              "Tarif & Nutzungslimits",
              "Aktiver Tarif, Fortschrittsbalken für Ordner- & Prompt-Kontingente (3 Ordner / 5 Prompts kostenlos vs. Unbegrenzt in Pro), Unterordner, aktive/gesamte Regeln, Ketten und Google Drive-Status."
            ],
            [
              "Archiv- & Speicherübersicht",
              "Gespeicherte Chats, Gesamtnachrichten, Ø Nachrichten/Chat, belegte Bytes in chrome.storage.local, Medien/Anhänge, angeheftete und unsortierte Chats."
            ],
            [
              "Backup- & Aktivitätsstatus",
              "Zeitstempel für letztes lokales JSON-Backup, letztes Google Drive-Backup, letzte Wiederherstellung, zuletzt indexierten und ältesten Chat."
            ],
            [
              "Plattform- & Ordnerverteilung",
              "Prozentbalken für ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral und Poe sowie Chat-Anzahl pro Ordner und Unterordner."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Tastenkürzel, Designs & Testphase",
        "table": {
          "headers": [
            "Kürzel",
            "Aktion"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Seitenpanel öffnen"
            ],
            [
              "Alt + Shift + S",
              "Aktiven Chat indexieren"
            ],
            [
              "/ (im Chatfeld)",
              "Inline-Prompt-Menü öffnen"
            ],
            [
              "← / → / Pos1 / Ende",
              "Tabs per Tastatur wechseln"
            ],
            [
              "Esc",
              "Dialoge oder /-Menü schließen"
            ]
          ]
        },
        "bullets": [
          "7 Tage kostenlos testen, danach dauerhaft kostenlos (3 Ordner, 5 Prompts, Suche, .MD & JSON). Pro ({{price_mo}}/Monat oder {{price_yr}}/Jahr, 37 % sparen) schaltet unbegrenzte Ordner, Unterordner, Auto-Regeln, Ketten und PDF/ZIP frei.",
          "Hilfe: Nach Installation KI-Tab einmal neu laden; für PDF Pop-ups zulassen.",
          "WCAG 2.1 AA: volle Tastaturnavigation, ARIA-Labels, hoher Kontrast und reduzierte Bewegung.",
          "Designs & Pro-Aktivierung: Klicke oben auf ◐ / ☀ / ☾ für System, Hell oder Dunkel. Gib unter Upgrade deinen Pro-Lizenzschlüssel ein (bis zu 21 Tage offline nutzbar)."
        ]
      }
    ]
  },
  "ja": {
    "skipLink": "ガイド本文へ移動",
    "tocTitle": "目次",
    "offlineBadge": "v1.8.8 · オフラインガイド",
    "ariaToc": "ガイドのセクション",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. クイックスタートと自動保存",
        "bullets": [
          "Chromeツールバーにピン留めし、chatgpt.com / claude.ai / gemini.google.com / grok.com / copilot.microsoft.com を開きます（既に開いているタブは一度再読み込み）。",
          "ツールバーアイコン、右下のフローティングボタン、または Alt+Shift+O でサイドパネルを開きます。",
          "AIの応答完了から数秒後に自動でローカル保存されます。",
          "「+ 会話を保存」、フローティングの「会話を保存」、または Alt+Shift+S でいつでも手動保存できます。",
          "フローティングボタン下の「–」でコンパクトな「+」に折りたためます。"
        ]
      },
      {
        "id": "folders",
        "title": "2. フォルダ・固定・元に戻す",
        "bullets": [
          "「+ フォルダ」で色分けフォルダを作成し、各チャットカードから分類できます。",
          "フォルダチップとプラットフォーム（ChatGPT / Claude / Gemini / Grok / Copilot）を組み合わせて絞り込めます。",
          "「固定」で重要な会話を上部に保持し、並び替えメニューで更新日・タイトル・メッセージ数順に整理できます。",
          "誤って削除しても、下部バーの「元に戻す」ですぐ復元できます。",
          "サブフォルダ＆自動ルール（Pro）：「+ フォルダ」で親フォルダを指定して階層化でき、「自動ルール」でキーワード一致による自動振り分けや未分類の一括整理が可能です。",
          "一括操作：複数のチャットにチェックを入れる（または「表示中をすべて選択」）と、フォルダ移動・一括エクスポート・一括削除（元に戻す対応）が可能です。",
          "メッセージ別ブックマーク＆ミニマップ（★）：ChatGPT・Claude・Gemini・Grok・Copilot・Perplexity・DeepSeek・Mistral・Poe 上やオフラインリーダーで各発言に ☆/★ ブックマークを付け、右端のミニマップから長いスレッド内の任意のターンへ即座にジャンプできます。",
          "開いている AI に合わせた自動優先並べ替え：ChatGPT・Claude・Gemini・Grok・Copilot・Perplexity・DeepSeek・Mistral・Poe を開くと、その AI に関連するフォルダとチャットが自動的に最上部へ並び替わります（「フィルタ」で切替可能）。"
        ]
      },
      {
        "id": "search",
        "title": "3. 全文検索とフィルタ",
        "intro": "タイトルと保存済みメッセージ全文を検索し、一致箇所をハイライト表示します。",
        "table": {
          "headers": [
            "目的",
            "検索例"
          ],
          "rows": [
            [
              "複数語を順不同で検索",
              "デプロイ データベース 移行"
            ],
            [
              "プラットフォームで絞り込み",
              "platform:claude 正規表現"
            ],
            [
              "フォルダ名で絞り込み",
              "in:コーディング API"
            ],
            [
              "プラットフォーム・フォルダ・語句を組み合わせ",
              "platform:gemini in:調査 要約"
            ]
          ]
        },
        "bullets": [
          "フィルタパネルと有効チップ：「フィルタ」でプラットフォーム・フォルダ・並び順を開閉でき、表示中のチップの × を押すと個別解除できます。"
        ]
      },
      {
        "id": "prompts",
        "title": "4. プロンプト集と / スラッシュ入力",
        "bullets": [
          "「プロンプト集」で「+ プロンプト」を押し、{{変数}}（例：{{言語}}、{{コード}}）付きテンプレートを登録できます。",
          "「挿入」で入力欄へ直接反映、「コピー」でクリップボードにコピーできます。",
          "ChatGPT・Claude・Gemini・Grok・Copilot・Perplexity・DeepSeek・Mistral・Poeの入力欄で / を入力すると候補メニューが表示されます。",
          "↑/↓ で選択、Enter または Tab で挿入、Esc で閉じます。",
          "プロンプトチェーン（Pro）：「プロンプトチェーン」に切り替えて共有{{変数}}付きの連続ステップを作成し、「実行」で順番に挿入できます。"
        ]
      },
      {
        "id": "export",
        "title": "5. 出力（MD・PDF・ZIP メディア含む）とオフライン閲覧",
        "bullets": [
          "オフライン閲覧：タイトルまたは「閲覧」をクリックするとサイドパネル内で読めます。↗ で元のURLを開きます。",
          "オフラインリーダー内の「ドライブに保存 (.md)」または「(.zip)」から、閲覧中の会話を直接 ThreadVault フォルダへ保存できます。",
          "クロスモデル・チャット引き継ぎ（⇄）：チャットカードの ⇄ やオフラインリーダーから、会話の全履歴またはコンパクト要約を ChatGPT・Claude・Gemini・Grok・Copilot・Perplexity・DeepSeek・Mistral・Poe へ転送し、自動で入力欄に挿入します。"
        ],
        "table": {
          "headers": [
            "形式",
            "用途",
            "含まれる内容"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion / Obsidian / GitHub",
              "見出し、表、リスト、リンク、装飾、言語付きコードブロック。"
            ],
            [
              "PDF",
              "共有・印刷",
              "印刷用ビューを表示します。「PDFに保存」を選択してください。"
            ],
            [
              "ZIP（メディア含む）",
              "画像・添付込みの完全アーカイブ",
              "chat.md、単体表示できる chat.html、metadata.json、media/（画像・SVG・音声・動画）、attachments/（AI生成ファイル・ZIP）。"
            ],
            [
              "一括出力",
              "プロジェクトまとめ",
              "表示中の全会話を目次付き1ファイルのMarkdownにまとめます。"
            ]
          ]
        },
        "tip": "ヒント：認証付き画像や添付ファイルを含めるため、ZIP出力はその会話タブを開いた状態で実行してください。"
      },
      {
        "id": "backup",
        "title": "6. バックアップ・復元・プライバシー",
        "bullets": [
          "データはお使いの端末に保存され、送信を選んだ場合を除き外部に出ません。自動でアップロードされることはありません。",
          "「JSONバックアップ」でフォルダ・会話・プロンプトを1ファイルに保存できます。",
          "復元時は「既存データと結合」または「すべて置換」を選択できます。",
          "Googleドライブ（任意）：「エクスポートとバックアップ」から接続します。エクスポートとバックアップはドライブ内の ThreadVault フォルダに保存され、ThreadVault が見られるのは自分で作成したファイルだけです。",
          "Driveのバックアップはパスフレーズで暗号化できます（AES-256-GCM）。設定しない場合は平文になり、忘れたパスフレーズは復元できません。",
          "アーカイブ統計の「詳細レポート ↗」から、保存チャット数・プラットフォーム/フォルダ別内訳・使用容量・最終バックアップ日時・プラン上限を確認し、.MD出力やPDF印刷が可能です。"
        ]
      },
      {
        "id": "report",
        "title": "7. ワークスペース分析・詳細レポート",
        "intro": "アーカイブ統計には最終バックアップ日時とプラン上限が表示されます。「詳細レポート ↗」から全項目のリアルタイム分析を確認できます：",
        "bullets": [
          "出力・共有：レポート画面の「レポートをコピー (.MD)」「.MD をダウンロード」「印刷 / PDF」で保存・共有できます。"
        ],
        "table": {
          "headers": [
            "レポート項目",
            "分析内容"
          ],
          "rows": [
            [
              "プランと利用上限",
              "現在のプラン、フォルダ・プロンプト使用率メーター（無料版 3フォルダ / 5プロンプト、Pro 無制限）、サブフォルダ、有効/全自動ルール数、チェーン数、Google ドライブ連携状態。"
            ],
            [
              "アーカイブとストレージ概要",
              "保存チャット数、総メッセージ数、平均メッセージ数、chrome.storage.local の実使用バイト数、メディア・添付数、ピン留め・未分類数。"
            ],
            [
              "バックアップとアクティビティ状況",
              "最終ローカル JSON バックアップ、最終 Google ドライブバックアップ、最終復元日時、最新インデックス日時、最古のアーカイブ日時。"
            ],
            [
              "プラットフォーム・フォルダ別内訳",
              "ChatGPT・Claude・Gemini・Grok・Copilot・Perplexity・DeepSeek・Mistral・Poe の割合バーと、各フォルダ（サブフォルダ含む）のチャット数。"
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. ショートカット・テーマ・試用",
        "table": {
          "headers": [
            "ショートカット",
            "操作"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "サイドパネルを開く"
            ],
            [
              "Alt + Shift + S",
              "現在の会話を保存・インデックス"
            ],
            [
              "/（入力欄）",
              "インラインプロンプト補完"
            ],
            [
              "← / → / Home / End",
              "キーボードでタブ切替"
            ],
            [
              "Esc",
              "モーダルまたは / メニューを閉じる"
            ]
          ]
        },
        "bullets": [
          "7日間の全機能無料トライアル後、永久無料プラン（フォルダ3個・プロンプト5件・検索・MD・JSON）で継続可能。Pro（{{price_mo}}/月 または {{price_yr}}/年、37%お得）で無制限フォルダ、サブフォルダ、自動ルール、チェーン、PDF/ZIPを解放。",
          "対処：インストール直後はAIタブを再読み込みしてください。PDFが開かない場合はポップアップを許可してください。",
          "WCAG 2.1 AA準拠：キーボード操作、ARIAラベル、高コントラスト、動きの軽減設定に対応。",
          "テーマ切替とライセンス認証：ヘッダーの ◐ / ☀ / ☾ ボタンで「システム / ライト / ダーク」を切替可能。「アップグレード」にライセンスキーを入力すると Pro が有効化されます（最大21日間オフライン利用可）。"
        ]
      }
    ]
  },
  "ru": {
    "skipLink": "Перейти к руководству",
    "tocTitle": "Содержание",
    "offlineBadge": "v1.8.8 · Офлайн-справка",
    "ariaToc": "Разделы руководства",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Быстрый старт и автосохранение",
        "bullets": [
          "Закрепите расширение в Chrome и откройте chatgpt.com, claude.ai, gemini.google.com, grok.com или copilot.microsoft.com (обновите уже открытую вкладку).",
          "Откройте боковую панель через значок, плавающую кнопку Органайзер или Alt+Shift+O.",
          "Диалоги автоматически индексируются через несколько секунд после завершения ответа ИИ.",
          "Сохраняйте вручную через + Сохранить чат или Alt+Shift+S.",
          "Нажмите – под плавающей панелью, чтобы свернуть её в компактную кнопку +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Папки, закрепление и отмена",
        "bullets": [
          "Нажмите + Папка, чтобы создать цветные папки и распределить чаты.",
          "Фильтруйте по папкам и платформам (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Закрепляйте важные чаты сверху и сортируйте по дате, названию или числу сообщений.",
          "Удалили случайно? Нажмите Отменить в нижней строке состояния.",
          "Вложенные подпапки и Авто-правила (Pro): выберите родительскую папку в + Папка для иерархии и используйте Правила для автоматической сортировки неразобранных чатов по ключевым словам.",
          "Массовые действия: отметьте несколько чатов (или нажмите Выбрать все), чтобы массово переместить их в папку, экспортировать или удалить с отменой.",
          "Закладки на сообщения и миникарта (★): наведите курсор на любую реплику в ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral или Poe (или в офлайн-просмотрщике), чтобы отметить её ☆/★ и быстро переходить по боковой миникарте.",
          "Автосортировка по активной ИИ: при открытии ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral или Poe связанные папки и чаты автоматически поднимаются наверх (настраивается в Фильтрах)."
        ]
      },
      {
        "id": "search",
        "title": "3. Полнотекстовый поиск и фильтры",
        "intro": "Поиск охватывает заголовки и тексты всех сохранённых сообщений с подсветкой совпадений.",
        "table": {
          "headers": [
            "Задача",
            "Пример запроса"
          ],
          "rows": [
            [
              "Несколько слов в любом порядке",
              "сервер база миграция"
            ],
            [
              "Фильтр по платформе",
              "platform:claude шаблон"
            ],
            [
              "Фильтр по папке",
              "in:код api"
            ],
            [
              "Комбинация фильтров",
              "platform:gemini in:исследования резюме"
            ]
          ]
        },
        "bullets": [
          "Панель фильтров и активные чипы: нажмите Фильтры для выбора платформы, папки и сортировки; крестик × на чипе мгновенно сбрасывает фильтр."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Библиотека промптов и команда /",
        "bullets": [
          "Создавайте шаблоны в Промптах с переменными {{variable}} (напр. {{язык}}, {{код}}).",
          "Нажмите Вставить для отправки в активное поле чата или Копир.",
          "Введите / в поле ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral или Poe для быстрого выбора промпта.",
          "Используйте ↑/↓, Enter или Tab для вставки, Esc для закрытия.",
          "Цепочки промптов (Pro): перейдите в Цепочки для многошаговых сценариев с общими {{переменными}} и нажмите Запустить для пошаговой вставки."
        ]
      },
      {
        "id": "export",
        "title": "5. Экспорт (MD, PDF, ZIP + Медиа) и офлайн-чтение",
        "bullets": [
          "Офлайн-чтение: нажмите на заголовок или Читать для просмотра в панели; ↗ открывает исходный URL.",
          "В офлайн-просмотрщике кнопки Сохранить на Диск (.md) и (.zip) загружают чат напрямую в папку ThreadVault на Google Диске.",
          "Передача чата между моделями ИИ (⇄): нажмите ⇄ на карточке чата или в офлайн-просмотрщике, чтобы перенести полный или компактный контекст в ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral или Poe с автовставкой."
        ],
        "table": {
          "headers": [
            "Формат",
            "Для чего",
            "Что внутри"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Заголовки, таблицы, списки, ссылки и блоки кода."
            ],
            [
              "PDF",
              "Печать и отправка",
              "Готовая к печати страница — выберите Сохранить как PDF."
            ],
            [
              "ZIP (+ Медиа)",
              "Полный архив с файлами",
              "chat.md, автономный chat.html, metadata.json, media/ (изображения, SVG, аудио, видео) и attachments/ (файлы и ZIP от ИИ)."
            ],
            [
              "Экспорт списка",
              "Документация проекта",
              "Объединяет все отфильтрованные чаты в один Markdown с оглавлением."
            ]
          ]
        },
        "tip": "Совет: запускайте экспорт .ZIP (+ Медиа) на открытой вкладке чата, чтобы сохранить защищённые сессией изображения и файлы."
      },
      {
        "id": "backup",
        "title": "6. Бэкап, восстановление и приватность",
        "bullets": [
          "Данные остаются на вашем устройстве, пока вы сами не решите их отправить. Ничего не загружается автоматически.",
          "Бэкап JSON сохраняет все папки, чаты и промпты в один файл.",
          "При восстановлении выберите Объединить или Заменить всё.",
          "Google Drive (необязательно): подключите его в разделе «Экспорт и резервная копия». Экспорты и копии сохраняются в папке ThreadVault на вашем Диске; ThreadVault видит только файлы, которые сам создал.",
          "Добавьте парольную фразу, чтобы шифровать копии на Диске (AES-256-GCM). Без неё файл хранится в открытом виде, а забытую фразу восстановить нельзя.",
          "Нажмите Полный отчёт ↗ в разделе статистики, чтобы увидеть число чатов, разбивку по платформам и папкам, объём памяти, время последних бэкапов и лимиты тарифа, а также сохранить отчёт в .MD или PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Полный отчёт и аналитика",
        "intro": "В блоке статистики видны время последнего бэкапа и лимиты тарифа. Нажмите Полный отчёт ↗ для подробной сводки:",
        "bullets": [
          "Экспорт отчёта: используйте Копировать отчёт (.MD), Скачать .MD или Печать / PDF для сохранения или отправки сводки."
        ],
        "table": {
          "headers": [
            "Раздел отчёта",
            "Что отслеживается"
          ],
          "rows": [
            [
              "Тариф и лимиты использования",
              "Активный тариф, шкалы квот папок и промптов (3 папки / 5 промптов бесплатно vs Безлимит в Pro), подпапки, активные/все правила, цепочки и статус Google Диска."
            ],
            [
              "Архив и использование памяти",
              "Число чатов, всего сообщений, среднее на чат, точный объём в chrome.storage.local, медиа/вложения, закреплённые и чаты без папки."
            ],
            [
              "Резервные копии и активность",
              "Время последнего локального JSON-бэкапа, бэкапа на Google Диск, последнего восстановления, самого нового и самого старого чата."
            ],
            [
              "По платформам и папкам",
              "Доли ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral и Poe, а также количество чатов по каждой папке и подпапке."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Горячие клавиши, темы и триал",
        "table": {
          "headers": [
            "Клавиши",
            "Действие"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Открыть боковую панель"
            ],
            [
              "Alt + Shift + S",
              "Сохранить активный чат"
            ],
            [
              "/ (в чате)",
              "Автодополнение промптов"
            ],
            [
              "← / → / Home / End",
              "Переключение вкладок с клавиатуры"
            ],
            [
              "Esc",
              "Закрыть окна или меню /"
            ]
          ]
        },
        "bullets": [
          "7 дней полного бесплатного триала, затем бесплатный тариф навсегда (3 папки, 5 промптов, поиск, .MD и JSON). Pro ({{price_mo}}/мес или {{price_yr}}/год, выгода 37%) открывает безлимит папок, подпапки, автоправила, цепочки и PDF/ZIP.",
          "Решение проблем: обновите вкладку ИИ после установки; разрешите всплывающие окна для PDF.",
          "Соответствует WCAG 2.1 AA: полная навигация с клавиатуры, ARIA, высокий контраст и режим уменьшенного движения.",
          "Темы и активация Pro: значок ◐ / ☀ / ☾ в шапке переключает Системную, Светлую и Тёмную темы. Введите лицензионный ключ в окне Обновить (работает офлайн до 21 дня)."
        ]
      }
    ]
  },
  "ko": {
    "skipLink": "가이드 본문으로 건너뛰기",
    "tocTitle": "목차",
    "offlineBadge": "v1.8.8 · 오프라인 가이드",
    "ariaToc": "가이드 섹션",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. 빠른 시작 및 자동 저장",
        "bullets": [
          "Chrome 도구 모음에 고정한 뒤 chatgpt.com, claude.ai, gemini.google.com, grok.com 또는 copilot.microsoft.com을 여세요(이미 열려 있던 탭은 한 번 새로고침).",
          "툴바 아이콘, 화면 오른쪽 하단 플로팅 버튼 또는 Alt+Shift+O로 사이드 패널을 여세요.",
          "AI 응답이 끝나고 몇 초가 지나면 대화가 자동으로 로컬에 색인됩니다.",
          "+ 대화 저장, 플로팅 대화 저장 버튼 또는 Alt+Shift+S로 언제든 수동 저장할 수 있습니다.",
          "플로팅 버튼 아래 – 를 누르면 작은 + 버튼으로 접을 수 있습니다."
        ]
      },
      {
        "id": "folders",
        "title": "2. 폴더, 고정 및 실행 취소",
        "bullets": [
          "+ 폴더를 눌러 색상별 폴더를 만들고 각 대화 카드에서 폴더를 지정하세요.",
          "폴더 칩(전체, 미분류, 사용자 폴더)과 플랫폼 필터(ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe)를 함께 사용할 수 있습니다.",
          "고정으로 중요한 대화를 상단에 유지하고, 정렬 메뉴로 최신순·오래된순·제목순·메시지 수순으로 정렬하세요.",
          "실수로 삭제했다면 하단 상태 표시줄의 실행 취소를 바로 누르세요.",
          "하위 폴더 및 자동 규칙(Pro): + 폴더에서 상위 폴더를 지정해 계층 구조를 만들고, 자동 규칙으로 미분류 대화를 키워드에 따라 자동 분류할 수 있습니다.",
          "일괄 작업: 여러 대화 카드를 체크하거나 표시된 항목 전체 선택을 눌러 폴더 이동, 일괄 내보내기, 일괄 삭제(실행 취소 지원)를 실행할 수 있습니다.",
          "대화 내 메시지 북마크 및 미니맵(★): ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe 화면이나 오프라인 리더에서 개별 메시지에 ☆/★ 북마크를 표시하고 오른쪽 미니맵으로 원하는 위치에 즉시 이동하세요.",
          "활성 AI 자동 상단 정렬: ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe 탭을 열면 해당 AI 관련 폴더와 대화가 자동으로 맨 위에 정렬됩니다(필터에서 켜고 끌 수 있음)."
        ]
      },
      {
        "id": "search",
        "title": "3. 전체 텍스트 검색 및 필터",
        "intro": "대화 제목과 저장된 모든 메시지 본문을 검색하고 일치하는 단어를 강조 표시합니다.",
        "table": {
          "headers": [
            "목적",
            "검색 예시"
          ],
          "rows": [
            [
              "여러 단어 순서 무관 검색",
              "배포 데이터베이스 마이그레이션"
            ],
            [
              "AI 플랫폼별 필터",
              "platform:claude 정규식"
            ],
            [
              "폴더별 필터",
              "in:코딩 API"
            ],
            [
              "플랫폼 + 폴더 + 키워드 조합",
              "platform:gemini in:리서치 요약"
            ]
          ]
        },
        "bullets": [
          "필터 패널 및 활성 칩: 필터 버튼을 눌러 플랫폼·폴더·정렬 옵션을 열고, 상단 활성 칩의 ×를 눌러 개별 필터를 즉시 해제하세요."
        ]
      },
      {
        "id": "prompts",
        "title": "4. 프롬프트 라이브러리 및 / 명령어",
        "bullets": [
          "프롬프트 탭에서 + 프롬프트를 눌러 {{언어}}, {{코드}} 같은 {{변수}} 템플릿을 저장하세요.",
          "삽입을 누르면 현재 AI 입력창에 바로 들어가며, 복사로 클립보드에 복사할 수 있습니다.",
          "ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe 입력창에 / 를 입력하면 인라인 프롬프트 자동완성이 열립니다.",
          "↑/↓ 로 이동하고 Enter 또는 Tab으로 삽입, Esc로 닫을 수 있습니다.",
          "프롬프트 체인(Pro): 프롬프트 체인 탭에서 공유 {{변수}}가 포함된 다단계 워크플로를 만들고 실행 버튼으로 순서대로 삽입하세요."
        ]
      },
      {
        "id": "export",
        "title": "5. 내보내기(MD, PDF, ZIP + 미디어) 및 오프라인 읽기",
        "bullets": [
          "오프라인 읽기: 대화 제목이나 읽기를 클릭하면 패널 안에서 바로 볼 수 있으며, ↗ 로 원본 URL을 엽니다.",
          "오프라인 리더 상단의 Drive에 저장 (.md) 또는 (.zip) 버튼으로 현재 대화를 Google 드라이브의 ThreadVault 폴더에 바로 업로드할 수 있습니다.",
          "크로스 모델 채팅 핸드오프(⇄): 대화 카드의 ⇄ 또는 오프라인 리더에서 전체/요약 맥락을 ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe으로 전송해 새 창에 자동으로 입력할 수 있습니다."
        ],
        "table": {
          "headers": [
            "형식",
            "추천 용도",
            "포함 항목"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "제목, 표, 목록, 링크, 서식 및 언어 태그가 포함된 코드 블록."
            ],
            [
              "PDF",
              "공유 및 인쇄",
              "인쇄용 보기 — Chrome 인쇄 창에서 PDF로 저장 선택."
            ],
            [
              "ZIP (+ 미디어)",
              "파일 포함 전체 아카이브",
              "chat.md, 오프라인 chat.html, metadata.json, media/(이미지·SVG·오디오·비디오), attachments/(AI 생성 파일·ZIP)."
            ],
            [
              "목록 내보내기",
              "프로젝트 문서화",
              "현재 폴더/검색 결과의 모든 대화를 목차가 포함된 단일 Markdown 파일로 묶습니다."
            ]
          ]
        },
        "tip": "팁: 세션 보호 이미지나 첨부 파일을 함께 묶으려면 해당 대화 탭을 연 상태에서 .ZIP (+ 미디어) 내보내기를 실행하세요."
      },
      {
        "id": "backup",
        "title": "6. 백업, 복원 및 개인정보 보호",
        "bullets": [
          "데이터는 직접 보내기로 선택하지 않는 한 기기에만 남으며, 자동으로 업로드되지 않습니다.",
          "JSON 백업으로 전체 폴더·대화·프롬프트를 단일 파일로 저장할 수 있습니다.",
          "JSON 복원 시 기존 데이터와 병합 또는 모두 교체를 선택할 수 있습니다.",
          "Google 드라이브(선택): 내보내기 및 백업 탭에서 연결하세요. 내보내기와 백업은 드라이브의 ThreadVault 폴더에 저장되며, ThreadVault는 자신이 만든 파일만 볼 수 있습니다.",
          "암호 문구를 설정하면 드라이브 백업이 암호화됩니다(AES-256-GCM). 없으면 평문이며, 잊어버린 암호 문구는 복구할 수 없습니다.",
          "아카이브 통계에서 전체 리포트 ↗를 클릭하면 저장된 대화 수, 플랫폼/폴더별 분포, 저장소 용량, 최근 백업 시각 및 플랜 한도를 확인하고 .MD 또는 PDF로 내보낼 수 있습니다."
        ]
      },
      {
        "id": "report",
        "title": "7. 워크스페이스 분석 및 전체 리포트",
        "intro": "아카이브 통계에서 최근 백업 시각과 플랜 한도를 바로 확인할 수 있으며, 전체 리포트 ↗를 누르면 상세 분석 화면이 열립니다:",
        "bullets": [
          "리포트 내보내기: 리포트 복사 (.MD), .MD 다운로드 또는 인쇄 / PDF로 전체 요약을 저장하거나 공유할 수 있습니다."
        ],
        "table": {
          "headers": [
            "리포트 섹션",
            "분석 항목"
          ],
          "rows": [
            [
              "플랜 및 사용 한도",
              "현재 플랜, 폴더·프롬프트 한도 진행률(무료 3개/5개 vs Pro 무제한), 하위 폴더, 활성/전체 규칙, 프롬프트 체인, Google 드라이브 연동 상태."
            ],
            [
              "아카이브 및 저장소 개요",
              "저장된 대화 수, 총 메시지 수, 대화당 평균 메시지, chrome.storage.local 실제 사용 용량, 미디어·첨부 수, 고정 및 미분류 대화 수."
            ],
            [
              "백업 및 활동 상태",
              "최근 로컬 JSON 백업, 최근 Google 드라이브 백업, 최근 복원, 최근 색인된 대화 및 가장 오래된 대화 시각."
            ],
            [
              "플랫폼 및 폴더별 분포",
              "ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe 비율 막대와 폴더·하위 폴더별 대화 수."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. 단축키, 테마 및 체험판",
        "table": {
          "headers": [
            "단축키",
            "기능"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "사이드 패널 열기"
            ],
            [
              "Alt + Shift + S",
              "현재 대화 저장 및 색인"
            ],
            [
              "/ (입력창에서)",
              "인라인 프롬프트 자동완성"
            ],
            [
              "← / → / Home / End",
              "키보드로 패널 탭 전환"
            ],
            [
              "Esc",
              "모달 또는 / 메뉴 닫기"
            ]
          ]
        },
        "bullets": [
          "7일 전체 무료 체험 후 평생 무료 플랜(폴더 3개, 프롬프트 5개, 검색, .MD, JSON)으로 계속 사용할 수 있습니다. Pro(월 {{price_mo}} 또는 연 {{price_yr}}, 37% 절약)에서 무제한 폴더, 하위 폴더, 자동 규칙, 체인, PDF/ZIP이 열립니다.",
          "문제 해결: 설치 직후 AI 탭을 한 번 새로고침하세요. PDF 창이 안 열리면 팝업 차단을 허용하세요.",
          "WCAG 2.1 AA 준수: 전체 키보드 탐색, 스크린 리더 ARIA, 고대비 다크 모드 및 동작 줄이기 지원.",
          "테마 전환 및 Pro 인증: 상단 ◐ / ☀ / ☾ 아이콘으로 시스템·라이트·다크 테마를 전환하세요. 업그레이드 창에 라이선스 키를 입력하면 Pro가 활성화됩니다(오프라인 최대 21일 유지)."
        ]
      }
    ]
  },
  "id": {
    "skipLink": "Lompat ke panduan",
    "tocTitle": "Daftar Isi",
    "offlineBadge": "v1.8.8 · Panduan Offline",
    "ariaToc": "Bagian panduan",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Mulai Cepat & Simpan Otomatis",
        "bullets": [
          "Sematkan ThreadVault di Chrome lalu buka chatgpt.com, claude.ai, gemini.google.com, grok.com, atau copilot.microsoft.com (muat ulang tab yang sudah terbuka).",
          "Buka panel samping lewat ikon ekstensi, tombol mengambang Pengatur, atau Alt+Shift+O.",
          "Percakapan terindeks otomatis beberapa detik setelah AI selesai menjawab.",
          "Simpan manual kapan saja lewat + Simpan Chat atau Alt+Shift+S.",
          "Klik – di bawah tombol mengambang untuk melipatnya menjadi tombol +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Folder, Sematkan & Urungkan",
        "bullets": [
          "Klik + Folder untuk membuat folder berwarna dan atur chat dari dropdown di setiap kartu.",
          "Filter berdasarkan folder dan platform (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Gunakan Sematkan untuk menahan chat penting di atas dan menu urutkan untuk menyusun ulang.",
          "Terhapus tanpa sengaja? Klik Urungkan di bilah status bawah.",
          "Subfolder & Aturan Otomatis (Pro): pilih Folder Induk di + Folder untuk membuat hierarki dan gunakan Aturan untuk mengelompokkan chat otomatis berdasarkan kata kunci.",
          "Aksi massal: centang beberapa kartu chat (atau klik Pilih semua yang tampil) untuk Pindah folder, Ekspor, atau Hapus sekaligus dengan Urungkan.",
          "Marka Pesan & Minimap (★): arahkan kursor ke pesan mana pun di ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, atau Poe (atau di Pembaca Offline) untuk menandai jawaban penting dengan ☆/★ dan melompat cepat lewat minimap samping.",
          "Urut Otomatis AI Aktif: Saat membuka ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, atau Poe, ThreadVault otomatis menempatkan folder dan chat untuk AI tersebut di urutan teratas (dapat diatur di Filter)."
        ]
      },
      {
        "id": "search",
        "title": "3. Pencarian Teks Penuh & Filter",
        "intro": "Pencarian memindai judul dan seluruh isi pesan yang tersimpan dengan sorotan kata.",
        "table": {
          "headers": [
            "Tujuan",
            "Contoh"
          ],
          "rows": [
            [
              "Beberapa kata urutan bebas",
              "docker basisdata migrasi"
            ],
            [
              "Filter platform AI",
              "platform:claude regex"
            ],
            [
              "Filter nama folder",
              "in:coding api"
            ],
            [
              "Gabungan filter",
              "platform:gemini in:riset ringkasan"
            ]
          ]
        },
        "bullets": [
          "Panel filter & chip aktif: klik Filter untuk membuka pilihan platform, folder, dan urutan, lalu klik × pada chip aktif untuk menghapusnya seketika."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Pustaka Prompt & Perintah /",
        "bullets": [
          "Di tab Prompt, klik + Prompt untuk menyimpan template dengan {{variabel}} seperti {{bahasa}} atau {{kode}}.",
          "Klik Sisipkan untuk langsung mengisi kotak chat aktif, atau Salin.",
          "Ketik / di kotak chat ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, atau Poe untuk pelengkapan otomatis prompt.",
          "Navigasi dengan ↑/↓, sisipkan dengan Enter atau Tab, tutup dengan Esc.",
          "Rantai Prompt (Pro): beralih ke Rantai Prompt untuk membuat alur kerja bertahap dengan {{variabel}} bersama, lalu klik Jalankan untuk menyisipkan tiap langkah berurutan."
        ]
      },
      {
        "id": "export",
        "title": "5. Ekspor (MD, PDF, ZIP + Media) & Baca Offline",
        "bullets": [
          "Pembaca offline: klik judul chat atau Baca untuk membaca tanpa internet; ↗ membuka URL asli.",
          "Di dalam Pembaca Offline, klik Simpan ke Drive (.md) atau (.zip) untuk mengunggah percakapan langsung ke folder ThreadVault di Google Drive.",
          "Estafet Chat Lintas-Model (⇄): klik ⇄ pada kartu chat atau di Pembaca Offline untuk memindahkan konteks lengkap atau ringkas ke ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, atau Poe dengan penyisipan otomatis."
        ],
        "table": {
          "headers": [
            "Format",
            "Cocok untuk",
            "Isi"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Judul, tabel, daftar, tautan, format teks, dan blok kode."
            ],
            [
              "PDF",
              "Berbagi & mencetak",
              "Tampilan siap cetak — pilih Simpan sebagai PDF."
            ],
            [
              "ZIP (+ Media)",
              "Arsip lengkap dengan media",
              "chat.md, chat.html offline, metadata.json, media/ (gambar, SVG, audio, video) & attachments/ (file dan ZIP dari AI)."
            ],
            [
              "Ekspor Tampilan",
              "Dokumentasi proyek",
              "Menggabungkan semua chat yang terlihat ke satu Markdown berdaftar isi."
            ]
          ]
        },
        "tip": "Tips: Jalankan Ekspor .ZIP (+ Media) saat tab chat sedang terbuka agar media yang dilindungi sesi ikut terunduh."
      },
      {
        "id": "backup",
        "title": "6. Cadangan, Pemulihan & Privasi",
        "bullets": [
          "Dữ liệu ở lại trên thiết bị của bạn trừ khi bạn chủ động gửi đi. Không có gì được tải lên tự động.",
          "Cadangkan JSON menyimpan seluruh folder, chat, dan prompt.",
          "Saat memulihkan, pilih Gabungkan data atau Ganti semua.",
          "Google Drive (tùy chọn): kết nối trong Xuất & Sao lưu. Bản xuất và sao lưu được lưu vào thư mục ThreadVault trong Drive của bạn; ThreadVault chỉ thấy các tệp do chính nó tạo.",
          "Thêm cụm mật khẩu để mã hóa bản sao lưu trên Drive (AES-256-GCM). Không có cụm mật khẩu thì tệp là văn bản thường, và cụm mật khẩu đã quên không thể khôi phục.",
          "Klik Laporan Lengkap ↗ di Statistik Arsip untuk melihat jumlah chat, rincian platform/folder, ukuran penyimpanan, waktu cadangan terakhir, dan batas paket, atau ekspor ke .MD / PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Laporan & Analisis Workspace",
        "intro": "Statistik Arsip menampilkan waktu cadangan terakhir dan batas paket secara sekilas. Klik Laporan Lengkap ↗ untuk audit lengkap:",
        "bullets": [
          "Ekspor & Bagikan: klik Salin Laporan (.MD), Unduh .MD, atau Cetak / PDF untuk menyimpan atau membagikan ringkasan workspace."
        ],
        "table": {
          "headers": [
            "Bagian Laporan",
            "Data yang Dianalisis"
          ],
          "rows": [
            [
              "Paket & Batas Penggunaan",
              "Paket aktif, meter kuota folder & prompt (3 folder / 5 prompt Gratis vs Tak Terbatas Pro), subfolder, aturan aktif/total, rantai prompt, dan kesiapan Google Drive."
            ],
            [
              "Ringkasan Arsip & Penyimpanan",
              "Chat tersimpan, total pesan, rata-rata pesan/chat, penggunaan byte chrome.storage.local, jumlah media & lampiran, chat disematkan, dan tanpa folder."
            ],
            [
              "Kesehatan Cadangan & Aktivitas",
              "Waktu cadangan JSON lokal terakhir, cadangan Google Drive terakhir, pemulihan terakhir, chat terbaru, dan chat terlama."
            ],
            [
              "Rincian Platform & Folder",
              "Grafik persentase ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, dan Poe, serta jumlah chat per folder dan subfolder."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Pintasan, Tema & Uji Coba",
        "table": {
          "headers": [
            "Pintasan",
            "Aksi"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Buka Panel Samping"
            ],
            [
              "Alt + Shift + S",
              "Simpan & indeks chat aktif"
            ],
            [
              "/ (di kotak chat)",
              "Buka pelengkapan otomatis prompt"
            ],
            [
              "← / → / Home / End",
              "Pindah tab panel lewat keyboard"
            ],
            [
              "Esc",
              "Tutup modal atau menu /"
            ]
          ]
        },
        "bullets": [
          "Uji coba penuh 7 hari otomatis, lalu berlanjut ke Gratis Selamanya (3 folder, 5 prompt, pencarian, .MD & JSON). Pro ({{price_mo}}/bln atau {{price_yr}}/thn, hemat 37%) membuka folder tak terbatas, subfolder, aturan otomatis, rantai prompt & PDF/ZIP.",
          "Pemecahan masalah: muat ulang tab AI setelah memasang; izinkan pop-up untuk PDF.",
          "Mendukung WCAG 2.1 AA: navigasi keyboard penuh, ARIA, kontras tinggi, dan pengurangan gerak.",
          "Tema & Aktivasi Pro: klik ikon ◐ / ☀ / ☾ di header untuk beralih antara Sistem, Terang, dan Gelap. Masukkan kunci lisensi di Upgrade untuk mengaktifkan Pro (aktif offline hingga 21 hari)."
        ]
      }
    ]
  },
  "it": {
    "skipLink": "Vai alla guida",
    "tocTitle": "Indice",
    "offlineBadge": "v1.8.8 · Guida offline",
    "ariaToc": "Sezioni della guida",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Avvio rapido e salvataggio automatico",
        "bullets": [
          "Fissa ThreadVault in Chrome e apri chatgpt.com, claude.ai, gemini.google.com, grok.com o copilot.microsoft.com (ricarica una volta le schede già aperte).",
          "Apri il pannello laterale dall'icona, dal pulsante flottante Organizzatore o con Alt+Shift+O.",
          "Le chat vengono indicizzate automaticamente pochi secondi dopo la fine della risposta dell'IA.",
          "Salva manualmente quando vuoi con + Salva Chat o Alt+Shift+S.",
          "Clicca – sotto i pulsanti flottanti per ridurli a un pulsante compatto +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Cartelle, fissaggio e annulla",
        "bullets": [
          "Clicca + Cartella per creare cartelle colorate e assegnare le chat dal menu di ogni scheda.",
          "Filtra per cartella e piattaforma (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Usa Fissa per tenere in alto le chat importanti e il menu di ordinamento per data, titolo o numero di messaggi.",
          "Eliminato per errore? Clicca subito Annulla nella barra di stato in basso.",
          "Sottocartelle e Regole automatiche (Pro): scegli una Cartella padre in + Cartella per creare gerarchie e usa Regole per ordinare automaticamente le chat per parole chiave.",
          "Azioni multiple: seleziona più schede chat (o clicca Seleziona tutte) per Spostare, Esportare o Eliminare in blocco con Annulla.",
          "Segnalibri dei messaggi e minimappa (★): passa il cursore su un messaggio in ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe (o nel Lettore offline) per salvarlo con ☆/★ e saltare rapidamente tramite la minimappa laterale.",
          "Ordinamento automatico per IA aperta: quando apri ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe, ThreadVault porta automaticamente in cima cartelle e chat di quella IA (regolabile in Filtri)."
        ]
      },
      {
        "id": "search",
        "title": "3. Ricerca full-text e filtri",
        "intro": "La ricerca controlla titoli e tutti i messaggi indicizzati, evidenziando le corrispondenze.",
        "table": {
          "headers": [
            "Obiettivo",
            "Esempio"
          ],
          "rows": [
            [
              "Più parole in qualsiasi ordine",
              "docker postgres migrazione"
            ],
            [
              "Filtra per piattaforma IA",
              "platform:claude regex"
            ],
            [
              "Filtra per cartella",
              "in:codice api"
            ],
            [
              "Combina filtri e parole",
              "platform:gemini in:ricerca riepilogo"
            ]
          ]
        },
        "bullets": [
          "Pannello filtri e chip attivi: clicca su Filtri per aprire piattaforma, cartella e ordinamento, e clicca × su un chip attivo per rimuoverlo subito."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Libreria prompt e comandi /",
        "bullets": [
          "In Prompt, clicca + Prompt per salvare modelli con {{variabile}} (es. {{linguaggio}}, {{codice}}).",
          "Clicca Inserisci per incollare nella chat attiva o Copia negli appunti.",
          "Digita / direttamente in ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe per l'autocompletamento dei prompt.",
          "Usa ↑/↓ per scegliere, Invio o Tab per inserire, Esc per chiudere.",
          "Catene di prompt (Pro): passa a Catene per creare flussi multi-step con {{variabili}} condivise e clicca Avvia per inserire ogni passaggio in sequenza."
        ]
      },
      {
        "id": "export",
        "title": "5. Esporta (MD, PDF, ZIP + Media) e lettura offline",
        "bullets": [
          "Lettore offline: clicca un titolo o Leggi per consultare le chat senza rete; ↗ riapre l'URL live.",
          "Nel Lettore offline, usa Salva su Drive (.md) o Salva su Drive (.zip) per caricare la chat direttamente nella cartella ThreadVault su Google Drive.",
          "Passaggio Chat tra Modelli IA (⇄): clicca ⇄ su una scheda chat o nel Lettore offline per trasferire il contesto completo o compatto in ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral o Poe con inserimento automatico."
        ],
        "table": {
          "headers": [
            "Formato",
            "Ideale per",
            "Contenuto"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Titoli, tabelle, elenchi, link e blocchi di codice."
            ],
            [
              "PDF",
              "Condivisione e stampa",
              "Vista pronta per la stampa — scegli Salva come PDF."
            ],
            [
              "ZIP (+ Media)",
              "Archivio completo",
              "chat.md, chat.html offline, metadata.json, media/ (immagini, SVG, audio, video) e attachments/ (file e ZIP dell'IA)."
            ],
            [
              "Esporta vista",
              "Documentazione progetto",
              "Unisce tutte le chat visibili in un unico Markdown con sommario."
            ]
          ]
        },
        "tip": "Suggerimento: esegui l'esportazione .ZIP (+ Media) con la chat aperta nella scheda attiva per includere i file protetti dalla sessione."
      },
      {
        "id": "backup",
        "title": "6. Backup, ripristino e privacy",
        "bullets": [
          "Data tetap ada di perangkat Anda kecuali Anda memilih untuk mengirimnya. Tidak ada yang diunggah otomatis.",
          "Backup JSON salva cartelle, chat e prompt in un unico file.",
          "Al ripristino scegli Unisci esistenti o Sostituisci tutto.",
          "Google Drive (opsional): hubungkan di Ekspor & Cadangan. Ekspor dan cadangan disimpan di folder ThreadVault di Drive Anda; ThreadVault hanya melihat file yang dibuatnya sendiri.",
          "Tambahkan frasa sandi untuk mengenkripsi cadangan di Drive (AES-256-GCM). Tanpa frasa sandi, file berupa teks biasa, dan frasa sandi yang lupa tidak bisa dipulihkan.",
          "Clicca su Report completo ↗ nelle Statistiche per controllare chat salvate, suddivisione per piattaforma/cartella, spazio usato, ultimi backup e limiti del piano, oppure esportarlo in .MD o PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Report e Analisi Workspace",
        "intro": "Le Statistiche mostrano a colpo d'occhio l'ultimo backup e i limiti del piano. Clicca su Report completo ↗ per l'analisi completa:",
        "bullets": [
          "Esporta e condividi: clicca su Copia Report (.MD), Scarica .MD o Stampa / PDF per salvare o condividere il riepilogo."
        ],
        "table": {
          "headers": [
            "Sezione del Report",
            "Cosa analizza"
          ],
          "rows": [
            [
              "Piano e Limiti di Utilizzo",
              "Piano attivo, barre quota cartelle e prompt (3 cartelle / 5 prompt Gratis vs Illimitato Pro), sottocartelle, regole attive/totali, catene e stato Google Drive."
            ],
            [
              "Panoramica Archivio e Spazio",
              "Chat salvate, messaggi totali, media per chat, byte reali in chrome.storage.local, media e allegati, chat fissate e senza cartella."
            ],
            [
              "Stato Backup e Attività",
              "Data e ora di ultimo backup JSON locale, ultimo backup Google Drive, ultimo ripristino, ultima chat indicizzata e chat più vecchia."
            ],
            [
              "Suddivisione per Piattaforma e Cartella",
              "Barre percentuali tra ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral e Poe, oltre al conteggio per cartella e sottocartella."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Scorciatoie, Temi e Prova",
        "table": {
          "headers": [
            "Scorciatoia",
            "Azione"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Apri pannello laterale"
            ],
            [
              "Alt + Shift + S",
              "Salva e indicizza chat attiva"
            ],
            [
              "/ (nella chat)",
              "Autocompletamento prompt"
            ],
            [
              "← / → / Home / End",
              "Cambia scheda da tastiera"
            ],
            [
              "Esc",
              "Chiudi finestre o menu /"
            ]
          ]
        },
        "bullets": [
          "7 giorni di prova completa gratis, poi continua con Gratis per sempre (3 cartelle, 5 prompt, ricerca, .MD e JSON). Pro ({{price_mo}}/mese o {{price_yr}}/anno, risparmia 37%) sblocca cartelle illimitate, sottocartelle, regole, catene e PDF/ZIP.",
          "Risoluzione: ricarica la scheda IA dopo l'installazione; consenti i pop-up per il PDF.",
          "Conforme WCAG 2.1 AA: navigazione completa da tastiera, ARIA, alto contrasto e riduzione animazioni.",
          "Temi e attivazione Pro: clicca l'icona ◐ / ☀ / ☾ in alto per alternare Sistema, Chiaro e Scuro. Inserisci la chiave di licenza in Upgrade per attivare Pro (valido offline fino a 21 giorni)."
        ]
      }
    ]
  },
  "tr": {
    "skipLink": "Kılavuza geç",
    "tocTitle": "İçindekiler",
    "offlineBadge": "v1.8.8 · Çevrimdışı Kılavuz",
    "ariaToc": "Kılavuz bölümleri",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Hızlı Başlangıç ve Otomatik Kayıt",
        "bullets": [
          "ThreadVault'ı Chrome araç çubuğuna sabitleyin ve chatgpt.com, claude.ai, gemini.google.com, grok.com veya copilot.microsoft.com açın (açık sekmeyi bir kez yenileyin).",
          "Yan paneli simgeden, yüzen Düzenleyici düğmesinden veya Alt+Shift+O ile açın.",
          "Yapay zeka yanıtı bittikten birkaç saniye sonra sohbet otomatik kaydedilir.",
          "+ Sohbeti Kaydet veya Alt+Shift+S ile istediğiniz zaman manuel kaydedebilirsiniz.",
          "Yüzen paneli küçültmek için altındaki – düğmesine tıklayın."
        ]
      },
      {
        "id": "folders",
        "title": "2. Klasörler, Sabitleme ve Geri Alma",
        "bullets": [
          "+ Klasör ile renkli klasörler oluşturun ve her karttan sohbetleri atayın.",
          "Klasör ve platforma (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe) göre filtreleyin.",
          "Önemli sohbetleri Sabitle ile üstte tutun; tarih, başlık veya mesaj sayısına göre sıralayın.",
          "Yanlışlıkla sildiyseniz alt çubuktaki Geri Al düğmesine hemen tıklayın.",
          "Alt Klasörler ve Otomatik Kurallar (Pro): + Klasör içinde Üst Klasör seçerek hiyerarşi oluşturun; Kurallar ile klasörsüz sohbetleri anahtar kelimelere göre otomatik sıralayın.",
          "Toplu işlemler: birden fazla sohbet kartını işaretleyin (veya Gösterilenlerin tümünü seç'e tıklayın) ve Geri Al desteğiyle topluca Taşıyın, Dışa Aktarın veya Silin.",
          "Sohbet İçi Mesaj Yer İmleri ve Mini Harita (★): ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral veya Poe üzerinde (ya da Çevrimdışı Okuyucu'da) herhangi bir mesajın üzerine gelerek ☆/★ ile işaretleyin ve yan mini haritadan tek tıkla atlayın.",
          "Etkin YZ Otomatik Sıralama: ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral veya Poe'u açtığınızda ThreadVault o yapay zekaya ait klasör ve sohbetleri otomatik olarak en üste taşır (Filtreler'den açılıp kapatılabilir)."
        ]
      },
      {
        "id": "search",
        "title": "3. Tam Metin Arama ve Filtreler",
        "intro": "Arama, başlıkları ve kayıtlı tüm mesaj metinlerini tarayıp eşleşmeleri vurgular.",
        "table": {
          "headers": [
            "Amaç",
            "Örnek"
          ],
          "rows": [
            [
              "Herhangi bir sırada çoklu kelime",
              "docker veritabanı geçiş"
            ],
            [
              "Platforma göre filtrele",
              "platform:claude regex"
            ],
            [
              "Klasöre göre filtrele",
              "in:kodlama api"
            ],
            [
              "Birleşik filtre",
              "platform:gemini in:araştırma özet"
            ]
          ]
        },
        "bullets": [
          "Filtre paneli ve etkin etiketler: platform, klasör ve sıralama seçeneklerini açmak için Filtreler'e tıklayın; etkin bir etiketi kaldırmak için üzerindeki × işaretine basın."
        ]
      },
      {
        "id": "prompts",
        "title": "4. İstem Kütüphanesi ve / Komutu",
        "bullets": [
          "İstem Kütüphanesinde + İstem ile {{dil}}, {{kod}} gibi {{değişken}} şablonları kaydedin.",
          "Ekle ile doğrudan aktif sohbet kutusuna yapıştırın veya Kopyala'yı kullanın.",
          "ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral veya Poe kutusuna / yazarak anında istem seçiciyi açın.",
          "↑/↓ ile gezin, Enter veya Tab ile ekleyin, Esc ile kapatın.",
          "İstem Zincirleri (Pro): Ortak {{değişkenler}} içeren çok adımlı iş akışları için İstem Zincirleri'ne geçin ve Çalıştır ile her adımı sırayla ekleyin."
        ]
      },
      {
        "id": "export",
        "title": "5. Dışa Aktarma (MD, PDF, ZIP + Medya) ve Çevrimdışı Okuma",
        "bullets": [
          "Çevrimdışı Okuyucu: Başlığa veya Oku'ya tıklayarak çevrimdışı okuyun; ↗ ile canlı bağlantıyı açın.",
          "Çevrimdışı Okuyucu içindeki Drive'a Kaydet (.md) veya (.zip) düğmeleriyle sohbeti doğrudan Google Drive'daki ThreadVault klasörüne yükleyin.",
          "Modeller Arası Sohbet Aktarımı (⇄): herhangi bir sohbet kartındaki veya Çevrimdışı Okuyucu'daki ⇄ düğmesine tıklayarak tam ya da kompakt bağlamı ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral veya Poe'a otomatik yapıştırarak aktarın."
        ],
        "table": {
          "headers": [
            "Biçim",
            "En İyi Kullanım",
            "İçerik"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Başlıklar, tablolar, listeler, bağlantılar ve kod blokları."
            ],
            [
              "PDF",
              "Paylaşım ve yazdırma",
              "Yazdırmaya hazır sayfa — PDF olarak kaydet seçin."
            ],
            [
              "ZIP (+ Medya)",
              "Medyalı tam arşiv",
              "chat.md, bağımsız chat.html, metadata.json, media/ (görsel, SVG, ses, video) ve attachments/ (AI dosyaları ve ZIP)."
            ],
            [
              "Görünümü Aktar",
              "Proje dokümantasyonu",
              "Görünen tüm sohbetleri içindekilerle tek Markdown dosyasında toplar."
            ]
          ]
        },
        "tip": "İpucu: Oturum korumalı görsel ve dosyaların eklenmesi için .ZIP (+ Medya) aktarımını ilgili sohbet sekmesi açıkken çalıştırın."
      },
      {
        "id": "backup",
        "title": "6. Yedekleme, Geri Yükleme ve Gizlilik",
        "bullets": [
          "I dati restano sul tuo dispositivo, a meno che tu non decida di inviarli. Nulla viene caricato automaticamente.",
          "JSON Yedekle tüm klasör, sohbet ve istemleri tek dosyaya kaydeder.",
          "Geri yüklerken Mevcutla birleştir veya Tümünü değiştir seçebilirsiniz.",
          "Google Drive (facoltativo): collegalo in Esporta e backup. Esportazioni e backup finiscono in una cartella ThreadVault nel tuo Drive; ThreadVault vede solo i file che crea.",
          "Aggiungi una passphrase per cifrare i backup su Drive (AES-256-GCM). Senza, il file è in chiaro e una passphrase dimenticata non può essere recuperata.",
          "Kayıtlı sohbet sayısını, platform/klasör dağılımını, depolama alanını, son yedekleme zamanlarını ve plan limitlerini görmek veya .MD / PDF olarak dışa aktarmak için Tam Rapor ↗ düğmesine tıklayın."
        ]
      },
      {
        "id": "report",
        "title": "7. Çalışma Alanı Raporu ve Analizi",
        "intro": "Arşiv İstatistikleri son yedekleme zamanını ve plan limitini özetler. Ayrıntılı canlı analiz için Tam Rapor ↗ düğmesine tıklayın:",
        "bullets": [
          "Raporu Dışa Aktar ve Paylaş: Raporu Kopyala (.MD), .MD İndir veya Yazdır / PDF seçenekleriyle özeti kaydedin ya da paylaşın."
        ],
        "table": {
          "headers": [
            "Rapor Bölümü",
            "Neleri Gösterir"
          ],
          "rows": [
            [
              "Plan ve Kullanım Limitleri",
              "Mevcut plan, klasör ve istem kota çubukları (Ücretsiz 3 klasör / 5 istem, Pro Sınırsız), alt klasörler, etkin/toplam kurallar, istem zincirleri ve Google Drive durumu."
            ],
            [
              "Arşiv ve Depolama Özeti",
              "Kayıtlı sohbetler, toplam mesaj, sohbet başına ortalama mesaj, chrome.storage.local bayt kullanımı, medya/ek sayısı, sabitlenen ve klasörsüz sohbetler."
            ],
            [
              "Yedekleme ve Etkinlik Durumu",
              "Son yerel JSON yedeği, son Google Drive yedeği, son geri yükleme, en son eklenen sohbet ve en eski arşivlenen sohbet zamanları."
            ],
            [
              "Platform ve Klasör Dağılımı",
              "ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral ve Poe yüzde çubukları ile klasör/alt klasör başına sohbet sayıları."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Kısayollar, Temalar ve Deneme",
        "table": {
          "headers": [
            "Kısayol",
            "İşlem"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Yan paneli aç"
            ],
            [
              "Alt + Shift + S",
              "Aktif sohbeti kaydet"
            ],
            [
              "/ (sohbet kutusunda)",
              "Satır içi istem tamamlama"
            ],
            [
              "← / → / Home / End",
              "Klavyeyle sekme değiştir"
            ],
            [
              "Esc",
              "Pencereleri veya / menüsünü kapat"
            ]
          ]
        },
        "bullets": [
          "7 günlük tam ücretsiz deneme sonrası Sonsuza Dek Ücretsiz (3 klasör, 5 istem, arama, .MD ve JSON) olarak devam eder. Pro ({{price_mo}}/ay veya {{price_yr}}/yıl, %37 tasarruf) sınırsız klasör, alt klasör, kurallar, zincirler ve PDF/ZIP açar.",
          "Sorun giderme: Kurulum sonrası AI sekmesini yenileyin; PDF için açılır pencerelere izin verin.",
          "WCAG 2.1 AA uyumlu: tam klavye desteği, ARIA, yüksek kontrast ve azaltılmış hareket.",
          "Temalar ve Pro Etkinleştirme: Sistem, Açık ve Koyu temalar arasında geçiş yapmak için üstteki ◐ / ☀ / ☾ simgesine tıklayın. Pro'yu etkinleştirmek için Yükselt penceresine lisans anahtarınızı girin (21 güne kadar çevrimdışı çalışır)."
        ]
      }
    ]
  },
  "vi": {
    "skipLink": "Chuyển đến hướng dẫn",
    "tocTitle": "Mục lục",
    "offlineBadge": "v1.8.8 · Hướng dẫn ngoại tuyến",
    "ariaToc": "Các phần hướng dẫn",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Bắt đầu nhanh & Tự động lưu",
        "bullets": [
          "Ghim ThreadVault trên Chrome, sau đó mở chatgpt.com, claude.ai, gemini.google.com, grok.com hoặc copilot.microsoft.com (tải lại tab đang mở một lần).",
          "Mở bảng điều khiển bằng biểu tượng trên thanh công cụ, nút nổi Quản lý hoặc phím Alt+Shift+O.",
          "Cuộc trò chuyện tự động lưu sau vài giây khi AI trả lời xong.",
          "Lưu thủ công bất cứ lúc nào bằng + Lưu Chat hoặc Alt+Shift+S.",
          "Nhấn – bên dưới nút nổi để thu gọn thành nút +."
        ]
      },
      {
        "id": "folders",
        "title": "2. Thư mục, Ghim & Hoàn tác",
        "bullets": [
          "Nhấn + Thư mục để tạo thư mục nhiều màu và phân loại chat trên từng thẻ.",
          "Lọc theo thư mục (Tất cả, Chưa phân loại, tùy chỉnh) kết hợp với nền tảng (ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe).",
          "Dùng Ghim để giữ cuộc trò chuyện quan trọng lên đầu và sắp xếp theo thời gian, tiêu đề hoặc số tin nhắn.",
          "Xóa nhầm? Nhấn ngay Hoàn tác ở thanh trạng thái bên dưới.",
          "Thư mục con & Quy tắc tự động (Pro): chọn Thư mục cha trong + Thư mục để tạo cây phân cấp và dùng Quy tắc để tự động phân loại cuộc trò chuyện theo từ khóa.",
          "Thao tác hàng loạt: chọn nhiều thẻ trò chuyện (hoặc nhấn Chọn tất cả đang hiện) để Di chuyển thư mục, Xuất hoặc Xóa hàng loạt kèm Hoàn tác.",
          "Đánh dấu tin nhắn & Bản đồ thu nhỏ (★): di chuột vào tin nhắn bất kỳ trên ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral hoặc Poe (hoặc trong Trình đọc ngoại tuyến) để gắn sao ☆/★ và nhảy nhanh qua bản đồ thu nhỏ bên cạnh.",
          "Tự động ưu tiên AI đang mở: Khi mở ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral hoặc Poe, ThreadVault tự động đưa thư mục và cuộc trò chuyện thuộc AI đó lên đầu (có thể bật/tắt trong Bộ lọc)."
        ]
      },
      {
        "id": "search",
        "title": "3. Tìm kiếm toàn văn & Bộ lọc",
        "intro": "Thanh tìm kiếm quét cả tiêu đề lẫn toàn bộ nội dung tin nhắn đã lưu và làm nổi bật từ khóa.",
        "table": {
          "headers": [
            "Mục tiêu",
            "Ví dụ"
          ],
          "rows": [
            [
              "Tìm nhiều từ không theo thứ tự",
              "triển khai cơ sở dữ liệu"
            ],
            [
              "Lọc theo nền tảng AI",
              "platform:claude biểu thức"
            ],
            [
              "Lọc theo tên thư mục",
              "in:lập trình api"
            ],
            [
              "Kết hợp bộ lọc",
              "platform:gemini in:nghiên cứu tóm tắt"
            ]
          ]
        },
        "bullets": [
          "Bảng bộ lọc & thẻ đang bật: nhấn Bộ lọc để mở tùy chọn nền tảng, thư mục, sắp xếp và nhấn × trên thẻ lọc để gỡ ngay."
        ]
      },
      {
        "id": "prompts",
        "title": "4. Thư viện Prompt & Lệnh /",
        "bullets": [
          "Trong Thư viện Prompt, nhấn + Prompt để lưu mẫu có biến {{biến}} (vd: {{ngôn_ngữ}}, {{mã}}).",
          "Nhấn Chèn để điền trực tiếp vào ô chat đang mở, hoặc Sao chép.",
          "Gõ / ngay trong ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral hoặc Poe để mở gợi ý prompt nhanh.",
          "Dùng ↑/↓ để chọn, Enter hoặc Tab để chèn, Esc để đóng.",
          "Chuỗi Prompt (Pro): chuyển sang Chuỗi Prompt để tạo quy trình nhiều bước dùng chung {{biến}}, sau đó nhấn Chạy chuỗi để chèn từng bước theo thứ tự."
        ]
      },
      {
        "id": "export",
        "title": "5. Xuất (MD, PDF, ZIP + Media) & Đọc ngoại tuyến",
        "bullets": [
          "Đọc ngoại tuyến: nhấn tiêu đề chat hoặc Đọc để xem trong bảng điều khiển; ↗ mở lại URL gốc.",
          "Trong Trình đọc ngoại tuyến, nhấn Lưu vào Drive (.md) hoặc (.zip) để tải thẳng cuộc trò chuyện lên thư mục ThreadVault trên Google Drive.",
          "Chuyển tiếp Hội thoại Đa Mô hình (⇄): nhấn ⇄ trên thẻ trò chuyện hoặc trong Trình đọc ngoại tuyến để chuyển ngữ cảnh đầy đủ hoặc rút gọn sang ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral hoặc Poe với tính năng tự động chèn."
        ],
        "table": {
          "headers": [
            "Định dạng",
            "Phù hợp cho",
            "Bao gồm"
          ],
          "rows": [
            [
              "Markdown (.md)",
              "Notion, Obsidian, GitHub",
              "Tiêu đề, bảng, danh sách, liên kết và khối mã có ngôn ngữ."
            ],
            [
              "PDF",
              "Chia sẻ & in ấn",
              "Trang tối ưu để in — chọn Lưu dưới dạng PDF."
            ],
            [
              "ZIP (+ Media)",
              "Lưu trữ đầy đủ kèm tệp",
              "chat.md, chat.html ngoại tuyến, metadata.json, media/ (ảnh, SVG, âm thanh, video) và attachments/ (tệp & ZIP do AI tạo)."
            ],
            [
              "Xuất danh sách",
              "Tài liệu dự án",
              "Gộp toàn bộ chat đang lọc vào một tệp Markdown có mục lục."
            ]
          ]
        },
        "tip": "Mẹo: Hãy xuất .ZIP (+ Media) khi cuộc trò chuyện đang mở ở tab hiện tại để tải trọn vẹn ảnh và tệp cần phiên đăng nhập."
      },
      {
        "id": "backup",
        "title": "6. Sao lưu, Khôi phục & Quyền riêng tư",
        "bullets": [
          "Verileriniz, siz göndermeyi seçmedikçe cihazınızda kalır. Hiçbir şey otomatik yüklenmez.",
          "Sao lưu JSON tải toàn bộ thư mục, chat và prompt thành 1 tệp.",
          "Khi khôi phục, chọn Gộp với dữ liệu hiện có hoặc Thay thế tất cả.",
          "Google Drive (isteğe bağlı): Dışa aktarma ve yedekleme bölümünden bağlayın. Dışa aktarmalar ve yedekler Drive'ınızdaki ThreadVault klasörüne kaydedilir; ThreadVault yalnızca kendi oluşturduğu dosyaları görür.",
          "Drive yedeklerini şifrelemek için bir parola cümlesi ekleyin (AES-256-GCM). Olmadan dosya düz metin olur ve unutulan parola cümlesi kurtarılamaz.",
          "Nhấn Báo cáo đầy đủ ↗ trong Thống kê lưu trữ để xem số cuộc trò chuyện, phân bổ nền tảng/thư mục, dung lượng, lần sao lưu gần nhất và giới hạn gói, hoặc xuất ra .MD / PDF."
        ]
      },
      {
        "id": "report",
        "title": "7. Báo cáo & Phân tích Không gian làm việc",
        "intro": "Mục Thống kê lưu trữ hiển thị nhanh lần sao lưu gần nhất và hạn mức gói. Nhấn Báo cáo đầy đủ ↗ để xem phân tích chi tiết:",
        "bullets": [
          "Xuất & Chia sẻ báo cáo: nhấn Sao chép báo cáo (.MD), Tải .MD hoặc In / PDF để lưu trữ hoặc chia sẻ bản tổng hợp."
        ],
        "table": {
          "headers": [
            "Mục báo cáo",
            "Nội dung thống kê"
          ],
          "rows": [
            [
              "Gói dịch vụ & Giới hạn sử dụng",
              "Gói hiện tại, thanh hạn mức thư mục & prompt (Miễn phí 3 thư mục / 5 prompt, Pro Không giới hạn), thư mục con, quy tắc bật/tổng, chuỗi prompt và trạng thái Google Drive."
            ],
            [
              "Tổng quan Lưu trữ & Dung lượng",
              "Số cuộc trò chuyện đã lưu, tổng tin nhắn, trung bình tin nhắn/chat, dung lượng chrome.storage.local thực tế, số hình ảnh/tệp đính kèm, số đã ghim và chưa phân loại."
            ],
            [
              "Trạng thái Sao lưu & Hoạt động",
              "Thời gian sao lưu JSON cục bộ gần nhất, sao lưu Google Drive gần nhất, khôi phục gần nhất, trò chuyện lưu mới nhất và cũ nhất."
            ],
            [
              "Phân bổ Nền tảng & Thư mục",
              "Biểu đồ tỷ lệ ChatGPT, Claude, Gemini, Grok, Copilot, Perplexity, DeepSeek, Mistral, Poe và số lượng cuộc trò chuyện theo từng thư mục, thư mục con."
            ]
          ]
        }
      },
      {
        "id": "shortcuts",
        "title": "8. Phím tắt, Giao diện & Dùng thử",
        "table": {
          "headers": [
            "Phím tắt",
            "Chức năng"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Mở bảng điều khiển"
            ],
            [
              "Alt + Shift + S",
              "Lưu cuộc trò chuyện hiện tại"
            ],
            [
              "/ (trong ô chat)",
              "Gợi ý prompt nhanh"
            ],
            [
              "← / → / Home / End",
              "Chuyển tab bằng bàn phím"
            ],
            [
              "Esc",
              "Đóng hộp thoại hoặc menu /"
            ]
          ]
        },
        "bullets": [
          "Dùng thử đầy đủ 7 ngày miễn phí, sau đó tiếp tục dùng Miễn phí trọn đời (3 thư mục, 5 prompt, tìm kiếm, .MD & JSON). Pro ({{price_mo}}/tháng hoặc {{price_yr}}/năm, tiết kiệm 37%) mở khóa không giới hạn thư mục, thư mục con, quy tắc, chuỗi & PDF/ZIP.",
          "Khắc phục: tải lại trang AI sau khi cài đặt; cho phép cửa sổ bật lên khi xuất PDF.",
          "Chuẩn WCAG 2.1 AA: hỗ trợ đầy đủ bàn phím, ARIA, độ tương phản cao và giảm chuyển động.",
          "Giao diện & Kích hoạt Pro: nhấn biểu tượng ◐ / ☀ / ☾ trên thanh tiêu đề để chuyển đổi Hệ thống, Sáng và Tối. Nhập mã bản quyền trong mục Nâng cấp để kích hoạt Pro (dùng ngoại tuyến tối đa 21 ngày)."
        ]
      }
    ]
  }
};











function acoEscapeHelpHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function acoFormatHelpText(str = "") {
  // Substitute prices before escaping so the {{...}} styling below does not touch them.
  let html = acoEscapeHelpHtml(str);

  // Style keyboard shortcuts as <kbd>
  html = html.replace(
    /\b(Alt\s*\+\s*Shift\s*\+\s*[OS]|Enter|Tab|Esc|Échap|Invio|Entrée|Pos1|Home|End|Ende)\b/g,
    "<kbd>$1</kbd>"
  );
  html = html.replace(/(↑\/↓|←\s*\/\s*→)/g, "<kbd>$1</kbd>");

  // Style template variables {{...}}, operators (platform:..., in:...), domains, and file/folder names as <code>
  html = html.replace(
    /(\{\{[^}]+\}\}|\b(?:platform|in):[^\s,。、；)]+|\b(?:chatgpt\.com|claude\.ai|gemini\.google\.com|grok\.com|copilot\.microsoft\.com|perplexity\.ai|chat\.deepseek\.com|chat\.mistral\.ai|poe\.com|chat\.md|chat\.html|metadata\.json|unlimitedStorage|media\/|attachments\/))/g,
    "<code>$1</code>"
  );

  return html;
}

function acoGetHelpContent(lang) {
  const raw = ACO_HELP_CONTENT[lang] || ACO_HELP_CONTENT.en;
  const vars = acoPriceVars(lang);
  const fill = (v) => {
    if (typeof v === "string") {
      return Object.entries(vars).reduce((s, [k, val]) => s.split(`{{${k}}}`).join(val), v);
    }
    if (Array.isArray(v)) return v.map(fill);
    if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]));
    return v;
  };
  return fill(raw);
}

function acoRenderHelpSectionInner(sec) {
  let html = "";
  if (sec.intro) {
    html += `<p>${acoFormatHelpText(sec.intro)}</p>`;
  }
  if (sec.bullets && sec.bullets.length) {
    html += "<ul>" + sec.bullets.map((b) => `<li>${acoFormatHelpText(b)}</li>`).join("") + "</ul>";
  }
  if (sec.table) {
    const ths = sec.table.headers.map((h) => `<th>${acoEscapeHelpHtml(h)}</th>`).join("");
    const isQueryOrKeyTable = sec.id === "search" || sec.id === "shortcuts";
    const trs = sec.table.rows
      .map((r) => {
        const tds = r
          .map((c, colIdx) => {
            if (sec.id === "search" && colIdx === 1) {
              return `<td><code>${acoEscapeHelpHtml(c)}</code></td>`;
            }
            if (sec.id === "shortcuts" && colIdx === 0) {
              return `<td><kbd>${acoEscapeHelpHtml(c)}</kbd></td>`;
            }
            return `<td>${acoFormatHelpText(c)}</td>`;
          })
          .join("");
        return `<tr>${tds}</tr>`;
      })
      .join("");
    html += `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
  }
  if (sec.tip) {
    html += `<div class="callout">${acoFormatHelpText(sec.tip)}</div>`;
  }
  return html;
}

function acoRenderHelpAccordion(containerEl, lang) {
  if (!containerEl) return;
  const data = acoGetHelpContent(lang);
  containerEl.innerHTML = data.sections
    .map(
      (sec, idx) => `
      <details class="help-section"${idx === 0 ? " open" : ""}>
        <summary>${acoEscapeHelpHtml(sec.title)}</summary>
        <div class="help-section-body">${acoRenderHelpSectionInner(sec)}</div>
      </details>`
    )
    .join("");
}

if (typeof window !== "undefined") {
  window.ACO_HELP_CONTENT = ACO_HELP_CONTENT;
  window.acoGetHelpContent = acoGetHelpContent;
  window.acoRenderHelpSectionInner = acoRenderHelpSectionInner;
  window.acoRenderHelpAccordion = acoRenderHelpAccordion;
}
