// AI Chat Organizer v1.3.16 — 14-Language Help & Tutorial Content + Rich Formatter

const ACO_HELP_CONTENT = {
  "en": {
    "skipLink": "Skip to guide",
    "tocTitle": "Contents",
    "offlineBadge": "v1.3.16 · Offline Guide",
    "ariaToc": "Guide sections",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Quick Start & Auto-Save",
        "bullets": [
          "Pin AI Chat Organizer in Chrome's toolbar, then open chatgpt.com, claude.ai, or gemini.google.com (refresh any already-open tab once).",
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
          "Filter by folder chips (All, Unsorted, custom) and combine with the platform filter (ChatGPT, Claude, Gemini).",
          "Click Pin to keep important threads at the top, and use the sort menu to order by updated date, oldest, title, or message count.",
          "Accidentally deleted a chat, folder, or prompt? Click Undo in the bottom status bar immediately."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Prompt Library & /Slash Commands",
        "bullets": [
          "Open Prompt Library and click + Prompt to save reusable templates with {{variable}} placeholders (e.g. {{language}}, {{topic}}, {{code}}).",
          "Click Insert to paste directly into the active AI chat box, or Copy to copy to clipboard.",
          "Type / directly inside ChatGPT, Claude, or Gemini to open inline prompt autocomplete.",
          "Use ↑/↓ to select, Enter or Tab to insert, and Esc to close. Templates with {{variables}} open a quick fill-in dialog first."
        ]
      },
      {
        "id": "export",
        "title": "5. Export (MD, PDF, ZIP + Media) & Offline Reader",
        "bullets": [
          "Offline Reader: Click any chat title or Read to view formatted chats offline; click ↗ to reopen the live URL."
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
          "100% local storage (unlimitedStorage)—your chats, folders, and prompts never leave your device.",
          "Click Backup JSON to download a portable archive of your entire workspace.",
          "Click Restore JSON and choose Merge with existing (safe combine) or Replace all."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Shortcuts, Trial & Troubleshooting",
        "table": {
          "headers": [
            "Shortcut",
            "Action"
          ],
          "rows": [
            [
              "Alt + Shift + O",
              "Open AI Chat Organizer Side Panel"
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
          "2-Day Free Trial starts automatically; Pro is $8/month or $60/year (save 37%). Exporting JSON Backup stays free forever.",
          "Troubleshooting: If indexing asks for a supported tab, refresh the AI page once. For PDF export, allow pop-ups if blocked.",
          "WCAG 2.1 AA compliant: full keyboard navigation, screen-reader ARIA labels, high-contrast dark mode, RTL Arabic, and reduced-motion support."
        ]
      }
    ]
  },
  "zh_CN": {
    "skipLink": "跳至指南正文",
    "tocTitle": "目录",
    "offlineBadge": "v1.3.16 · 离线指南",
    "ariaToc": "指南章节",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. 快速上手与自动保存",
        "bullets": [
          "在 Chrome 工具栏固定 AI 聊天整理器，然后打开 chatgpt.com、claude.ai 或 gemini.google.com（已打开的标签页请刷新一次）。",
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
          "点击文件夹标签（全部、未分类或自定义文件夹），并可结合平台筛选器（ChatGPT、Claude、Gemini）过滤。",
          "点击「置顶」将重要对话固定在顶部；使用排序菜单按更新时间、最早、标题或消息数排序。",
          "误删对话、文件夹或提示词时，可立即点击底部状态栏的「撤销」恢复。"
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
        }
      },
      {
        "id": "prompts",
        "title": "4. 提示词库与 / 斜杠命令",
        "bullets": [
          "在「提示词库」中点击「+ 提示词」，使用 {{变量}} 占位符（如 {{语言}}、{{代码}}）保存常用模板。",
          "点击「插入」直接填入当前 AI 输入框，或点击「复制」到剪贴板。",
          "在 ChatGPT、Claude 或 Gemini 输入框直接键入 / 即可唤出提示词自动补全菜单。",
          "使用 ↑/↓ 选择，按 Enter 或 Tab 插入，按 Esc 关闭；包含 {{变量}} 的模板会自动弹出填写框。"
        ]
      },
      {
        "id": "export",
        "title": "5. 导出（MD/PDF/ZIP 含媒体）与离线阅读",
        "bullets": [
          "离线阅读器：点击对话标题或「阅读」即可在侧边栏离线浏览完整排版；点击 ↗ 在新标签页打开原对话。"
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
          "100% 本地存储（已启用 unlimitedStorage），对话、文件夹与提示词绝不上传至外部服务器。",
          "点击「备份 JSON」将整个工作区导出为单个可移植文件。",
          "点击「恢复 JSON」时可选择「与现有数据合并」或「全部替换」。"
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. 快捷键、试用与故障排除",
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
          "安装即享 2 天全功能免费试用；专业版 $8/月 或 $60/年（省 37%）。导出 JSON 备份永久免费。",
          "故障排除：若提示未检测到支持页面，请刷新 AI 网页一次；若无法打开 PDF 窗口，请允许弹出窗口。",
          "符合 WCAG 2.1 AA 无障碍标准：支持完整键盘导航、屏幕阅读器 ARIA 标签、高对比度深色主题及减少动态效果。"
        ]
      }
    ]
  },
  "es": {
    "skipLink": "Ir a la guía",
    "tocTitle": "Contenido",
    "offlineBadge": "v1.3.16 · Guía sin conexión",
    "ariaToc": "Secciones de la guía",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Inicio rápido y autoguardado",
        "bullets": [
          "Fija AI Chat Organizer en Chrome y abre chatgpt.com, claude.ai o gemini.google.com (recarga una vez las pestañas ya abiertas).",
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
          "Filtra por carpeta (Todos, Sin carpeta, personalizadas) y combínalo con el filtro de plataforma (ChatGPT, Claude, Gemini).",
          "Usa Fijar para mantener hilos clave arriba y el menú de orden para ordenar por fecha, título o cantidad de mensajes.",
          "¿Borraste algo por error? Pulsa Deshacer en la barra inferior al instante."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Biblioteca de prompts y comando /",
        "bullets": [
          "En Prompts, pulsa + Prompt para guardar plantillas con variables {{variable}} (ej. {{lenguaje}}, {{código}}).",
          "Pulsa Insertar para pegar directamente en el chat activo o Copiar para el portapapeles.",
          "Escribe / en el cuadro de ChatGPT, Claude o Gemini para abrir el autocompletado de prompts.",
          "Navega con ↑/↓, confirma con Enter o Tab y cierra con Esc. Las plantillas con {{variables}} abren un formulario rápido."
        ]
      },
      {
        "id": "export",
        "title": "5. Exportar (MD, PDF, ZIP + Media) y lectura offline",
        "bullets": [
          "Lector offline: pulsa cualquier título o Leer para consultar chats sin conexión; pulsa ↗ para abrir la URL original."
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
          "Almacenamiento 100% local (unlimitedStorage): tus datos nunca salen de tu navegador.",
          "Usa Respaldar JSON para descargar una copia completa de carpetas, chats y prompts.",
          "Al restaurar JSON puedes elegir Combinar con existentes o Reemplazar todo."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Atajos, prueba y solución de problemas",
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
          "Prueba gratuita de 2 días incluida; Pro cuesta $8/mes o $60/año (ahorra 37%). El respaldo JSON es siempre gratis.",
          "Solución: si no detecta la página, recarga la pestaña de IA una vez; para PDF, permite ventanas emergentes.",
          "Compatible con WCAG 2.1 AA: navegación completa por teclado, ARIA, alto contraste y preferencia de movimiento reducido."
        ]
      }
    ]
  },
  "ar": {
    "skipLink": "تخطي إلى الدليل",
    "tocTitle": "المحتويات",
    "offlineBadge": "v1.3.16 · دليل بلا إنترنت",
    "ariaToc": "أقسام الدليل",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. البدء السريع والحفظ التلقائي",
        "bullets": [
          "ثبّت الإضافة في شريط Chrome، ثم افتح chatgpt.com أو claude.ai أو gemini.google.com (حدّث الصفحة مرة واحدة إذا كانت مفتوحة مسبقاً).",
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
          "صفّ المحادثات حسب المجلد والمنصة (ChatGPT وClaude وGemini).",
          "استخدم تثبيت لإبقاء المحادثات المهمة في الأعلى، وقائمة الفرز للترتيب حسب التاريخ أو العنوان أو عدد الرسائل.",
          "هل حذفت شيئاً بالخطأ؟ اضغط تراجع في شريط الحالة السفلي فوراً."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. مكتبة القوالب وأوامر /",
        "bullets": [
          "افتح مكتبة القوالب واضغط + قالب لحفظ قوالب تحتوي على متغيرات مثل {{اللغة}} و{{الكود}}.",
          "اضغط إدراج للصق القالب مباشرة في مربع الدردشة النشط، أو نسخ لحفظه في الحافظة.",
          "اكتب / مباشرة داخل مربع الدردشة لفتح قائمة القوالب التلقائية.",
          "تنقّل بـ ↑/↓ واختر بـ Enter أو Tab وأغلق بـ Esc."
        ]
      },
      {
        "id": "export",
        "title": "5. التصدير (MD وPDF وZIP + الوسائط) والقراءة بلا إنترنت",
        "bullets": [
          "القارئ بلا إنترنت: اضغط عنوان أي محادثة أو قراءة لعرضها داخل اللوحة، واضغط ↗ لفتح الرابط الأصلي."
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
          "تخزين محلي 100% (unlimitedStorage) — لا تُرسل محادثاتك إلى أي خادم خارجي.",
          "استخدم نسخ احتياطي JSON لحفظ كل مجلداتك ومحادثاتك وقوالبك.",
          "عند الاستعادة اختر الدمج مع الموجود أو استبدال الكل."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. الاختصارات والتجربة وحل المشكلات",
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
          "تجربة مجانية ليومين، ثم الاشتراك Pro مقابل $8/شهر أو $60/سنة (وفر 37%). تصدير نسخة JSON مجاني دائماً.",
          "حل المشكلات: حدّث تبويب الدردشة مرة واحدة بعد التثبيت؛ واسمح بالنوافذ المنبثقة لطباعة PDF.",
          "متوافق مع WCAG 2.1 AA مع دعم كامل للوحة المفاتيح وقارئات الشاشة واتجاه RTL."
        ]
      }
    ]
  },
  "pt_BR": {
    "skipLink": "Ir para o guia",
    "tocTitle": "Conteúdo",
    "offlineBadge": "v1.3.16 · Guia Offline",
    "ariaToc": "Seções do guia",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Início rápido e salvamento automático",
        "bullets": [
          "Fixe o AI Chat Organizer na barra do Chrome e abra chatgpt.com, claude.ai ou gemini.google.com (atualize abas já abertas).",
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
          "Filtre por pasta (Todos, Sem pasta, personalizadas) e combine com a plataforma (ChatGPT, Claude, Gemini).",
          "Use Fixar para manter conversas importantes no topo e o menu de ordenação para organizar por data, título ou mensagens.",
          "Excluiu algo por engano? Clique em Desfazer na barra inferior imediatamente."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Biblioteca de prompts e comando /",
        "bullets": [
          "Em Prompts, clique em + Prompt para criar modelos com {{variavel}} (ex.: {{linguagem}}, {{código}}).",
          "Clique em Inserir para enviar ao campo de chat ativo ou Copiar para a área de transferência.",
          "Digite / diretamente no ChatGPT, Claude ou Gemini para abrir o autocompletar de prompts.",
          "Navegue com ↑/↓, confirme com Enter ou Tab e feche com Esc."
        ]
      },
      {
        "id": "export",
        "title": "5. Exportar (MD, PDF, ZIP + Mídia) e leitura offline",
        "bullets": [
          "Leitor offline: clique no título ou em Ler para ver chats formatados sem internet; clique em ↗ para abrir a URL original."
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
          "Armazenamento 100% local (unlimitedStorage): seus dados ficam apenas no seu navegador.",
          "Use Backup JSON para salvar todas as pastas, chats e prompts.",
          "Em Restaurar JSON, escolha Mesclar com existentes ou Substituir tudo."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Atalhos, teste e solução de problemas",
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
          "Teste grátis de 2 dias automático; Pro por $8/mês ou $60/ano (economize 37%). O Backup JSON é sempre gratuito.",
          "Solução: atualize a aba da IA após instalar; permita pop-ups caso o PDF não abra.",
          "Compatível com WCAG 2.1 AA: navegação completa por teclado, ARIA, alto contraste e movimento reduzido."
        ]
      }
    ]
  },
  "fr": {
    "skipLink": "Aller au guide",
    "tocTitle": "Sommaire",
    "offlineBadge": "v1.3.16 · Guide hors ligne",
    "ariaToc": "Sections du guide",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Démarrage rapide et sauvegarde auto",
        "bullets": [
          "Épinglez AI Chat Organizer dans Chrome puis ouvrez chatgpt.com, claude.ai ou gemini.google.com (actualisez les onglets déjà ouverts).",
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
          "Filtrez par dossier (Tous, Non classés, personnalisés) et par plateforme (ChatGPT, Claude, Gemini).",
          "Utilisez Épingler pour garder vos fils importants en haut et le tri par date, titre ou nombre de messages.",
          "Suppression accidentelle ? Cliquez immédiatement sur Annuler dans la barre inférieure."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Prompts et commandes /",
        "bullets": [
          "Dans Prompts, cliquez sur + Prompt pour enregistrer des modèles avec {{variable}} (ex. {{langage}}, {{code}}).",
          "Cliquez sur Insérer pour coller dans la zone de chat active, ou Copier.",
          "Tapez / directement dans ChatGPT, Claude ou Gemini pour afficher vos prompts.",
          "Naviguez avec ↑/↓, validez avec Entrée ou Tab, fermez avec Échap."
        ]
      },
      {
        "id": "export",
        "title": "5. Export (MD, PDF, ZIP + Médias) et lecture hors ligne",
        "bullets": [
          "Lecteur hors ligne : cliquez sur un titre ou Lire pour consulter vos discussions sans connexion ; ↗ rouvre l'URL d'origine."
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
          "Stockage 100 % local (unlimitedStorage) : vos discussions restent sur votre appareil.",
          "Sauvegarder JSON exporte dossiers, chats et prompts dans un seul fichier.",
          "Restaurer JSON permet de Fusionner ou Tout remplacer."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Raccourcis, essai et dépannage",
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
          "Essai gratuit de 2 jours ; Pro à 8 $/mois ou 60 $/an (-37 %). La sauvegarde JSON reste toujours gratuite.",
          "Dépannage : actualisez l'onglet IA après installation ; autorisez les pop-ups pour l'export PDF.",
          "Conforme WCAG 2.1 AA : navigation clavier complète, ARIA, contraste élevé et réduction des animations."
        ]
      }
    ]
  },
  "de": {
    "skipLink": "Zur Anleitung springen",
    "tocTitle": "Inhalt",
    "offlineBadge": "v1.3.16 · Offline-Anleitung",
    "ariaToc": "Abschnitte der Anleitung",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Schnellstart & automatisches Speichern",
        "bullets": [
          "Hefte AI Chat Organizer in Chrome an und öffne chatgpt.com, claude.ai oder gemini.google.com (bereits offene Tabs einmal neu laden).",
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
          "Filtere nach Ordnern (Alle, Unsortiert, eigene) und Plattformen (ChatGPT, Claude, Gemini).",
          "Hefte wichtige Threads oben an und sortiere nach Datum, Titel oder Nachrichtenanzahl.",
          "Versehentlich gelöscht? Klicke sofort auf Rückgängig in der unteren Statusleiste."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Prompt-Bibliothek & /Slash-Befehle",
        "bullets": [
          "Speichere unter Prompts mit + Prompt wiederverwendbare Vorlagen mit {{variable}} (z. B. {{sprache}}, {{code}}).",
          "Nutze Einfügen für direktes Einsetzen im aktiven Chat oder Kopieren.",
          "Tippe / direkt in ChatGPT, Claude oder Gemini für die Inline-Prompt-Vorschläge.",
          "Mit ↑/↓ wählen, Enter oder Tab einfügen, Esc schließen."
        ]
      },
      {
        "id": "export",
        "title": "5. Export (MD, PDF, ZIP + Medien) & Offline-Reader",
        "bullets": [
          "Offline-Reader: Klicke auf Titel oder Lesen, um Chats offline zu lesen; ↗ öffnet die Live-URL."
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
          "100 % lokal gespeichert (unlimitedStorage) — keine Übertragung an externe Server.",
          "JSON sichern exportiert alle Ordner, Chats und Prompts.",
          "Beim Laden kannst du Zusammenführen oder Alles ersetzen wählen."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Tastenkürzel, Testphase & Fehlerbehebung",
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
          "2 Tage kostenlos testen; Pro kostet $8/Monat oder $60/Jahr (37 % sparen). JSON-Backup bleibt immer gratis.",
          "Hilfe: Nach Installation KI-Tab einmal neu laden; für PDF Pop-ups zulassen.",
          "WCAG 2.1 AA: volle Tastaturnavigation, ARIA-Labels, hoher Kontrast und reduzierte Bewegung."
        ]
      }
    ]
  },
  "ja": {
    "skipLink": "ガイド本文へ移動",
    "tocTitle": "目次",
    "offlineBadge": "v1.3.16 · オフラインガイド",
    "ariaToc": "ガイドのセクション",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. クイックスタートと自動保存",
        "bullets": [
          "Chromeツールバーにピン留めし、chatgpt.com / claude.ai / gemini.google.com を開きます（既に開いているタブは一度再読み込み）。",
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
          "フォルダチップとプラットフォーム（ChatGPT / Claude / Gemini）を組み合わせて絞り込めます。",
          "「固定」で重要な会話を上部に保持し、並び替えメニューで更新日・タイトル・メッセージ数順に整理できます。",
          "誤って削除しても、下部バーの「元に戻す」ですぐ復元できます。"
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
        }
      },
      {
        "id": "prompts",
        "title": "4. プロンプト集と / スラッシュ入力",
        "bullets": [
          "「プロンプト集」で「+ プロンプト」を押し、{{変数}}（例：{{言語}}、{{コード}}）付きテンプレートを登録できます。",
          "「挿入」で入力欄へ直接反映、「コピー」でクリップボードにコピーできます。",
          "ChatGPT・Claude・Geminiの入力欄で / を入力すると候補メニューが表示されます。",
          "↑/↓ で選択、Enter または Tab で挿入、Esc で閉じます。"
        ]
      },
      {
        "id": "export",
        "title": "5. 出力（MD・PDF・ZIP メディア含む）とオフライン閲覧",
        "bullets": [
          "オフライン閲覧：タイトルまたは「閲覧」をクリックするとサイドパネル内で読めます。↗ で元のURLを開きます。"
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
          "100%ローカル保存（unlimitedStorage対応）。会話データは外部サーバーへ送信されません。",
          "「JSONバックアップ」でフォルダ・会話・プロンプトを1ファイルに保存できます。",
          "復元時は「既存データと結合」または「すべて置換」を選択できます。"
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. ショートカット・試用・トラブル対処",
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
          "2日間無料トライアル付き。Proは $8/月 または $60/年（37%お得）。JSONバックアップは永久無料です。",
          "対処：インストール直後はAIタブを再読み込みしてください。PDFが開かない場合はポップアップを許可してください。",
          "WCAG 2.1 AA準拠：キーボード操作、ARIAラベル、高コントラスト、動きの軽減設定に対応。"
        ]
      }
    ]
  },
  "ru": {
    "skipLink": "Перейти к руководству",
    "tocTitle": "Содержание",
    "offlineBadge": "v1.3.16 · Офлайн-справка",
    "ariaToc": "Разделы руководства",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Быстрый старт и автосохранение",
        "bullets": [
          "Закрепите расширение в Chrome и откройте chatgpt.com, claude.ai или gemini.google.com (обновите уже открытую вкладку).",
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
          "Фильтруйте по папкам и платформам (ChatGPT, Claude, Gemini).",
          "Закрепляйте важные чаты сверху и сортируйте по дате, названию или числу сообщений.",
          "Удалили случайно? Нажмите Отменить в нижней строке состояния."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Библиотека промптов и команда /",
        "bullets": [
          "Создавайте шаблоны в Промптах с переменными {{variable}} (напр. {{язык}}, {{код}}).",
          "Нажмите Вставить для отправки в активное поле чата или Копир.",
          "Введите / в поле ChatGPT, Claude или Gemini для быстрого выбора промпта.",
          "Используйте ↑/↓, Enter или Tab для вставки, Esc для закрытия."
        ]
      },
      {
        "id": "export",
        "title": "5. Экспорт (MD, PDF, ZIP + Медиа) и офлайн-чтение",
        "bullets": [
          "Офлайн-чтение: нажмите на заголовок или Читать для просмотра в панели; ↗ открывает исходный URL."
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
          "100% локальное хранение (unlimitedStorage) — данные не отправляются на внешние серверы.",
          "Бэкап JSON сохраняет все папки, чаты и промпты в один файл.",
          "При восстановлении выберите Объединить или Заменить всё."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Горячие клавиши, триал и помощь",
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
          "2 дня бесплатного триала; Pro — $8/мес или $60/год (выгода 37%). Экспорт JSON-бэкапа бесплатен всегда.",
          "Решение проблем: обновите вкладку ИИ после установки; разрешите всплывающие окна для PDF.",
          "Соответствует WCAG 2.1 AA: полная навигация с клавиатуры, ARIA, высокий контраст и режим уменьшенного движения."
        ]
      }
    ]
  },
  "ko": {
    "skipLink": "가이드 본문으로 건너뛰기",
    "tocTitle": "목차",
    "offlineBadge": "v1.3.16 · 오프라인 가이드",
    "ariaToc": "가이드 섹션",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. 빠른 시작 및 자동 저장",
        "bullets": [
          "Chrome 도구 모음에 고정한 뒤 chatgpt.com, claude.ai 또는 gemini.google.com을 여세요(이미 열려 있던 탭은 한 번 새로고침).",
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
          "폴더 칩(전체, 미분류, 사용자 폴더)과 플랫폼 필터(ChatGPT, Claude, Gemini)를 함께 사용할 수 있습니다.",
          "고정으로 중요한 대화를 상단에 유지하고, 정렬 메뉴로 최신순·오래된순·제목순·메시지 수순으로 정렬하세요.",
          "실수로 삭제했다면 하단 상태 표시줄의 실행 취소를 바로 누르세요."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. 프롬프트 라이브러리 및 / 명령어",
        "bullets": [
          "프롬프트 탭에서 + 프롬프트를 눌러 {{언어}}, {{코드}} 같은 {{변수}} 템플릿을 저장하세요.",
          "삽입을 누르면 현재 AI 입력창에 바로 들어가며, 복사로 클립보드에 복사할 수 있습니다.",
          "ChatGPT, Claude, Gemini 입력창에 / 를 입력하면 인라인 프롬프트 자동완성이 열립니다.",
          "↑/↓ 로 이동하고 Enter 또는 Tab으로 삽입, Esc로 닫을 수 있습니다."
        ]
      },
      {
        "id": "export",
        "title": "5. 내보내기(MD, PDF, ZIP + 미디어) 및 오프라인 읽기",
        "bullets": [
          "오프라인 읽기: 대화 제목이나 읽기를 클릭하면 패널 안에서 바로 볼 수 있으며, ↗ 로 원본 URL을 엽니다."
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
          "100% 로컬 저장(unlimitedStorage) — 대화와 프롬프트는 외부 서버로 전송되지 않습니다.",
          "JSON 백업으로 전체 폴더·대화·프롬프트를 단일 파일로 저장할 수 있습니다.",
          "JSON 복원 시 기존 데이터와 병합 또는 모두 교체를 선택할 수 있습니다."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. 단축키, 체험판 및 문제 해결",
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
          "2일 무료 체험이 자동 시작되며 Pro는 월 $8 또는 연 $60(37% 절약)입니다. JSON 백업은 평생 무료입니다.",
          "문제 해결: 설치 직후 AI 탭을 한 번 새로고침하세요. PDF 창이 안 열리면 팝업 차단을 허용하세요.",
          "WCAG 2.1 AA 준수: 전체 키보드 탐색, 스크린 리더 ARIA, 고대비 다크 모드 및 동작 줄이기 지원."
        ]
      }
    ]
  },
  "id": {
    "skipLink": "Lompat ke panduan",
    "tocTitle": "Daftar Isi",
    "offlineBadge": "v1.3.16 · Panduan Offline",
    "ariaToc": "Bagian panduan",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Mulai Cepat & Simpan Otomatis",
        "bullets": [
          "Sematkan AI Chat Organizer di Chrome lalu buka chatgpt.com, claude.ai, atau gemini.google.com (muat ulang tab yang sudah terbuka).",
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
          "Filter berdasarkan folder dan platform (ChatGPT, Claude, Gemini).",
          "Gunakan Sematkan untuk menahan chat penting di atas dan menu urutkan untuk menyusun ulang.",
          "Terhapus tanpa sengaja? Klik Urungkan di bilah status bawah."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Pustaka Prompt & Perintah /",
        "bullets": [
          "Di tab Prompt, klik + Prompt untuk menyimpan template dengan {{variabel}} seperti {{bahasa}} atau {{kode}}.",
          "Klik Sisipkan untuk langsung mengisi kotak chat aktif, atau Salin.",
          "Ketik / di kotak chat ChatGPT, Claude, atau Gemini untuk pelengkapan otomatis prompt.",
          "Navigasi dengan ↑/↓, sisipkan dengan Enter atau Tab, tutup dengan Esc."
        ]
      },
      {
        "id": "export",
        "title": "5. Ekspor (MD, PDF, ZIP + Media) & Baca Offline",
        "bullets": [
          "Pembaca offline: klik judul chat atau Baca untuk membaca tanpa internet; ↗ membuka URL asli."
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
          "100% penyimpanan lokal (unlimitedStorage) — data tidak dikirim ke server eksternal.",
          "Cadangkan JSON menyimpan seluruh folder, chat, dan prompt.",
          "Saat memulihkan, pilih Gabungkan data atau Ganti semua."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Pintasan, Uji Coba & Pemecahan Masalah",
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
          "Uji coba gratis 2 hari; Pro $8/bulan atau $60/tahun (hemat 37%). Cadangan JSON selalu gratis.",
          "Pemecahan masalah: muat ulang tab AI setelah memasang; izinkan pop-up untuk PDF.",
          "Mendukung WCAG 2.1 AA: navigasi keyboard penuh, ARIA, kontras tinggi, dan pengurangan gerak."
        ]
      }
    ]
  },
  "it": {
    "skipLink": "Vai alla guida",
    "tocTitle": "Indice",
    "offlineBadge": "v1.3.16 · Guida offline",
    "ariaToc": "Sezioni della guida",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Avvio rapido e salvataggio automatico",
        "bullets": [
          "Fissa AI Chat Organizer in Chrome e apri chatgpt.com, claude.ai o gemini.google.com (ricarica una volta le schede già aperte).",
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
          "Filtra per cartella e piattaforma (ChatGPT, Claude, Gemini).",
          "Usa Fissa per tenere in alto le chat importanti e il menu di ordinamento per data, titolo o numero di messaggi.",
          "Eliminato per errore? Clicca subito Annulla nella barra di stato in basso."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Libreria prompt e comandi /",
        "bullets": [
          "In Prompt, clicca + Prompt per salvare modelli con {{variabile}} (es. {{linguaggio}}, {{codice}}).",
          "Clicca Inserisci per incollare nella chat attiva o Copia negli appunti.",
          "Digita / direttamente in ChatGPT, Claude o Gemini per l'autocompletamento dei prompt.",
          "Usa ↑/↓ per scegliere, Invio o Tab per inserire, Esc per chiudere."
        ]
      },
      {
        "id": "export",
        "title": "5. Esporta (MD, PDF, ZIP + Media) e lettura offline",
        "bullets": [
          "Lettore offline: clicca un titolo o Leggi per consultare le chat senza rete; ↗ riapre l'URL live."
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
          "Archiviazione 100% locale (unlimitedStorage): i dati restano sul tuo dispositivo.",
          "Backup JSON salva cartelle, chat e prompt in un unico file.",
          "Al ripristino scegli Unisci esistenti o Sostituisci tutto."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Scorciatoie, prova e risoluzione problemi",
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
          "Prova gratuita di 2 giorni; Pro a $8/mese o $60/anno (risparmia 37%). Il Backup JSON è sempre gratis.",
          "Risoluzione: ricarica la scheda IA dopo l'installazione; consenti i pop-up per il PDF.",
          "Conforme WCAG 2.1 AA: navigazione completa da tastiera, ARIA, alto contrasto e riduzione animazioni."
        ]
      }
    ]
  },
  "tr": {
    "skipLink": "Kılavuza geç",
    "tocTitle": "İçindekiler",
    "offlineBadge": "v1.3.16 · Çevrimdışı Kılavuz",
    "ariaToc": "Kılavuz bölümleri",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Hızlı Başlangıç ve Otomatik Kayıt",
        "bullets": [
          "AI Chat Organizer'ı Chrome araç çubuğuna sabitleyin ve chatgpt.com, claude.ai veya gemini.google.com açın (açık sekmeyi bir kez yenileyin).",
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
          "Klasör ve platforma (ChatGPT, Claude, Gemini) göre filtreleyin.",
          "Önemli sohbetleri Sabitle ile üstte tutun; tarih, başlık veya mesaj sayısına göre sıralayın.",
          "Yanlışlıkla sildiyseniz alt çubuktaki Geri Al düğmesine hemen tıklayın."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. İstem Kütüphanesi ve / Komutu",
        "bullets": [
          "İstem Kütüphanesinde + İstem ile {{dil}}, {{kod}} gibi {{değişken}} şablonları kaydedin.",
          "Ekle ile doğrudan aktif sohbet kutusuna yapıştırın veya Kopyala'yı kullanın.",
          "ChatGPT, Claude veya Gemini kutusuna / yazarak anında istem seçiciyi açın.",
          "↑/↓ ile gezin, Enter veya Tab ile ekleyin, Esc ile kapatın."
        ]
      },
      {
        "id": "export",
        "title": "5. Dışa Aktarma (MD, PDF, ZIP + Medya) ve Çevrimdışı Okuma",
        "bullets": [
          "Çevrimdışı Okuyucu: Başlığa veya Oku'ya tıklayarak çevrimdışı okuyun; ↗ ile canlı bağlantıyı açın."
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
          "%100 yerel depolama (unlimitedStorage) — verileriniz cihazınızdan çıkmaz.",
          "JSON Yedekle tüm klasör, sohbet ve istemleri tek dosyaya kaydeder.",
          "Geri yüklerken Mevcutla birleştir veya Tümünü değiştir seçebilirsiniz."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Kısayollar, Deneme ve Sorun Giderme",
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
          "2 günlük ücretsiz deneme dahildir; Pro ayda $8 veya yılda $60 (%37 tasarruf). JSON Yedekleme her zaman ücretsizdir.",
          "Sorun giderme: Kurulum sonrası AI sekmesini yenileyin; PDF için açılır pencerelere izin verin.",
          "WCAG 2.1 AA uyumlu: tam klavye desteği, ARIA, yüksek kontrast ve azaltılmış hareket."
        ]
      }
    ]
  },
  "vi": {
    "skipLink": "Chuyển đến hướng dẫn",
    "tocTitle": "Mục lục",
    "offlineBadge": "v1.3.16 · Hướng dẫn ngoại tuyến",
    "ariaToc": "Các phần hướng dẫn",
    "sections": [
      {
        "id": "getting-started",
        "title": "1. Bắt đầu nhanh & Tự động lưu",
        "bullets": [
          "Ghim AI Chat Organizer trên Chrome, sau đó mở chatgpt.com, claude.ai hoặc gemini.google.com (tải lại tab đang mở một lần).",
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
          "Lọc theo thư mục (Tất cả, Chưa phân loại, tùy chỉnh) kết hợp với nền tảng (ChatGPT, Claude, Gemini).",
          "Dùng Ghim để giữ cuộc trò chuyện quan trọng lên đầu và sắp xếp theo thời gian, tiêu đề hoặc số tin nhắn.",
          "Xóa nhầm? Nhấn ngay Hoàn tác ở thanh trạng thái bên dưới."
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
        }
      },
      {
        "id": "prompts",
        "title": "4. Thư viện Prompt & Lệnh /",
        "bullets": [
          "Trong Thư viện Prompt, nhấn + Prompt để lưu mẫu có biến {{biến}} (vd: {{ngôn_ngữ}}, {{mã}}).",
          "Nhấn Chèn để điền trực tiếp vào ô chat đang mở, hoặc Sao chép.",
          "Gõ / ngay trong ChatGPT, Claude hoặc Gemini để mở gợi ý prompt nhanh.",
          "Dùng ↑/↓ để chọn, Enter hoặc Tab để chèn, Esc để đóng."
        ]
      },
      {
        "id": "export",
        "title": "5. Xuất (MD, PDF, ZIP + Media) & Đọc ngoại tuyến",
        "bullets": [
          "Đọc ngoại tuyến: nhấn tiêu đề chat hoặc Đọc để xem trong bảng điều khiển; ↗ mở lại URL gốc."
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
          "Lưu trữ 100% cục bộ (unlimitedStorage) — dữ liệu không rời khỏi thiết bị của bạn.",
          "Sao lưu JSON tải toàn bộ thư mục, chat và prompt thành 1 tệp.",
          "Khi khôi phục, chọn Gộp với dữ liệu hiện có hoặc Thay thế tất cả."
        ]
      },
      {
        "id": "shortcuts",
        "title": "7. Phím tắt, Dùng thử & Khắc phục sự cố",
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
          "Miễn phí dùng thử 2 ngày; Pro giá $8/tháng hoặc $60/năm (tiết kiệm 37%). Sao lưu JSON luôn miễn phí.",
          "Khắc phục: tải lại trang AI sau khi cài đặt; cho phép cửa sổ bật lên khi xuất PDF.",
          "Chuẩn WCAG 2.1 AA: hỗ trợ đầy đủ bàn phím, ARIA, độ tương phản cao và giảm chuyển động."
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
  let html = acoEscapeHelpHtml(str);

  // Style keyboard shortcuts as <kbd>
  html = html.replace(
    /\b(Alt\s*\+\s*Shift\s*\+\s*[OS]|Enter|Tab|Esc|Échap|Invio|Entrée|Pos1|Home|End|Ende)\b/g,
    "<kbd>$1</kbd>"
  );
  html = html.replace(/(↑\/↓|←\s*\/\s*→)/g, "<kbd>$1</kbd>");

  // Style template variables {{...}}, operators (platform:..., in:...), domains, and file/folder names as <code>
  html = html.replace(
    /(\{\{[^}]+\}\}|\b(?:platform|in):[^\s,。、；)]+|\b(?:chatgpt\.com|claude\.ai|gemini\.google\.com|chat\.md|chat\.html|metadata\.json|unlimitedStorage|media\/|attachments\/))/g,
    "<code>$1</code>"
  );

  return html;
}

function acoGetHelpContent(lang) {
  return ACO_HELP_CONTENT[lang] || ACO_HELP_CONTENT.en;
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
