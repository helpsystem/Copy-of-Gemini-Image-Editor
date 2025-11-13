import { Prompt, PromptCategory } from './types';

export const PROMPT_CATEGORIES: PromptCategory[] = [
  {
    name: 'Filters & Color',
    prompts: [
      { id: 'cinematic_teal_orange', english: 'Apply a cinematic teal and orange color grade', persian: 'اعمال فیلتر رنگی سینمایی (آبی و نارنجی)' },
      { id: 'moody_dark', english: 'Create a moody, dark, and atmospheric tone', persian: 'ایجاد تم تیره و اتمسفریک' },
      { id: 'vibrant', english: 'Boost colors to be more vibrant and saturated', persian: 'افزایش شادابی و اشباع رنگ‌ها' },
      { id: 'pastel_dream', english: 'Transform colors to a soft, pastel dream-like palette', persian: 'تبدیل به پالت رنگی پاستلی و رویایی' },
      { id: 'sepia', english: 'Apply a classic sepia tone filter', persian: 'اعمال فیلتر کلاسیک سپیا' },
      { id: 'faded_film', english: 'Give the image a faded, vintage film look', persian: 'ایجاد ظاهر فیلم قدیمی و رنگ‌پریده' },
      { id: 'bw_dramatic', english: 'Convert to a high-contrast, dramatic black and white', persian: 'تبدیل به سیاه و سفید دراماتیک با کنتراست بالا' },
      { id: 'infrared_glow', english: 'Simulate an infrared photo effect with a surreal glow', persian: 'شبیه‌سازی افکت عکس مادون قرمز با درخشش سورئال' },
      { id: 'cross_processed', english: 'Apply a cross-processed film look with skewed colors', persian: 'اعمال افکت فیلم کراس پراسس با رنگ‌های خاص' },
      { id: 'bleach_bypass', english: 'Create a bleach bypass effect with low saturation and high contrast', persian: 'ایجاد افکت بلیچ بای‌پاس (کم‌اشباع و پرکنتراست)' },
    ],
  },
  {
    name: 'Lighting Effects',
    prompts: [
      { id: 'golden_hour', english: 'Add a warm, golden hour glow', persian: 'افزودن درخشش گرم ساعت طلایی' },
      { id: 'studio_lighting', english: 'Apply dramatic, professional studio lighting', persian: 'اعمال نورپردازی استودیویی حرفه‌ای و دراماتیک' },
      { id: 'soft_backlight', english: 'Introduce a soft backlight to create a halo effect', persian: 'ایجاد نور پس‌زمینه نرم (افکت هاله)' },
      { id: 'neon_noir', english: 'Give it a neon-noir aesthetic with pink and blue lights', persian: 'ایجاد زیبایی‌شناسی نئون-نوآر با نورهای صورتی و آبی' },
      { id: 'rim_lighting', english: 'Add rim lighting to outline the subject', persian: 'افزودن نور حاشیه‌ای برای برجسته‌سازی سوژه' },
      { id: 'rembrandt_lighting', english: 'Use Rembrandt lighting for a dramatic, classic portrait feel', persian: 'استفاده از نورپردازی رامبراند برای حس پرتره کلاسیک' },
      { id: 'volumetric_rays', english: 'Add volumetric light rays streaming through the scene', persian: 'افزودن پرتوهای نور حجمی در صحنه' },
      { id: 'hard_shadows', english: 'Create strong, hard-edged shadows for a dramatic effect', persian: 'ایجاد سایه‌های تند و تیز برای افکت دراماتیک' },
    ],
  },
  {
    name: 'Photography Styles',
    prompts: [
      { id: 'dslr_shallow_dof', english: 'DSLR photo, 50mm lens, f/1.8, shallow depth of field', persian: 'عکس DSLR، لنز 50mm، عمق میدان کم (f/1.8)' },
      { id: 'wide_angle_landscape', english: 'Wide-angle landscape photograph, capturing the grand scale', persian: 'عکس منظره با لنز واید، ثبت مقیاس بزرگ' },
      { id: 'macro_shot', english: 'Macro photography, extreme close-up, intricate details', persian: 'عکاسی ماکرو، کلوزآپ شدید، جزئیات پیچیده' },
      { id: 'long_exposure', english: 'Long exposure shot with light trails and motion blur', persian: 'عکس با نوردهی طولانی، رد نور و تاری حرکت' },
      { id: 'lomography', english: 'Lomography style, high contrast, saturated, light leaks', persian: 'سبک لوموگرافی، کنتراست بالا، اشباع، نشت نور' },
      { id: 'polaroid_photo', english: 'A faded, vintage Polaroid photograph', persian: 'عکس پولاروید قدیمی و رنگ‌پریده' },
      { id: 'drone_aerial_view', english: 'Aerial drone shot, top-down perspective of the scene', persian: 'عکس هوایی با پهپاد، نمای از بالا به پایین' },
    ],
  },
  {
    name: 'Artistic Styles',
    prompts: [
      { id: 'watercolor', english: 'Transform into a watercolor painting', persian: 'تبدیل به نقاشی آبرنگ' },
      { id: 'oil_painting', english: 'Transform into a classic oil painting with thick impasto', persian: 'تبدیل به نقاشی رنگ روغن کلاسیک با ضربات ضخیم' },
      { id: 'sketch', english: 'Convert the image to a detailed pencil sketch', persian: 'تبدیل به طراحی با مداد با جزئیات' },
      { id: 'comic_book', english: 'Apply a comic book art style with halftones and bold outlines', persian: 'اعمال استایل کتاب کمیک با هافتون و خطوط ضخیم' },
      { id: 'impressionist', english: 'Give it an impressionist painting style, in the style of Monet', persian: 'ایجاد استایل نقاشی امپرسیونیستی، به سبک مونه' },
      { id: 'pop_art', english: 'Reimagine in a pop art style, in the style of Andy Warhol', persian: 'بازآفرینی به سبک پاپ آرت، به سبک اندی وارهول' },
      { id: 'art_nouveau', english: 'Redraw in an Art Nouveau style with flowing, organic lines', persian: 'ترسیم مجدد به سبک آرت نوو با خطوط روان و ارگانیک' },
      { id: 'ukiyo-e', english: 'Transform into a Japanese Ukiyo-e woodblock print', persian: 'تبدیل به چاپ چوبی ژاپنی اوکی‌یوئه' },
      { id: 'gothic_art', english: 'Reimagine in a Gothic art style with dark themes and architecture', persian: 'بازآفرینی به سبک هنر گوتیک با تم‌ها و معماری تیره' },
    ],
  },
    {
    name: '3D & Render Styles',
    prompts: [
      { id: 'unreal_engine', english: 'Render in Unreal Engine 5, photorealistic, cinematic', persian: 'رندر در Unreal Engine 5، فتورئالیستیک، سینمایی' },
      { id: 'disney_pixar_3d', english: 'Recreate in the style of a Disney Pixar 3D animated movie', persian: 'بازآفرینی به سبک انیمیشن سه‌بعدی دیزنی پیکسار' },
      { id: 'low_poly', english: 'Transform into a low-poly 3D art style, geometric', persian: 'تبدیل به سبک هنری سه‌بعدی Low-poly، هندسی' },
      { id: 'voxel_art', english: 'Convert into voxel art, minecraft style', persian: 'تبدیل به هنر وکسل، به سبک ماینکرفت' },
      { id: 'claymation', english: 'Recreate as a claymation (stop-motion clay) scene', persian: 'بازآفرینی به صورت یک صحنه استاپ-موشن خمیری' },
      { id: 'isometric_diorama', english: 'Create a miniature isometric 3D diorama of the scene', persian: 'ایجاد یک دیورامای سه‌بعدی ایزومتریک مینیاتوری' },
    ],
  },
  {
    name: 'Conceptual & Abstract',
    prompts: [
        { id: 'double_exposure', english: 'Create a double exposure effect combining the subject and a forest', persian: 'ایجاد افکت نوردهی دوگانه با ترکیب سوژه و جنگل' },
        { id: 'surrealist_dream', english: 'Transform into a surrealist dreamscape in the style of Salvador Dalí', persian: 'تبدیل به یک منظره رویایی سورئال به سبک سالوادور دالی' },
        { id: 'abstract_expressionism', english: 'Convert to an abstract expressionist piece with bold, chaotic energy', persian: 'تبدیل به یک اثر اکسپرسیونیسم انتزاعی با انرژی جسورانه' },
        { id: 'shattered_glass', english: 'Apply a shattered glass or fragmented mirror effect', persian: 'اعمال افکت شیشه شکسته یا آینه تکه‌تکه شده' },
        { id: 'glitch_art', english: 'Introduce digital glitch art effects and artifacts', persian: 'افزودن افکت‌ها و آرتیفکت‌های گلیچ آرت دیجیتال' },
    ]
  },
  {
    name: 'Fixes & Enhancements',
    prompts: [
        { id: 'enhance_details', english: 'Increase sharpness and enhance fine details', persian: 'افزایش وضوح و بهبود جزئیات' },
        { id: 'remove_noise', english: 'Reduce image noise and grain', persian: 'کاهش نویز و گرین تصویر' },
        { id: 'color_correct', english: 'Automatically correct the color balance', persian: 'اصلاح خودکار توازن رنگ' },
        { id: 'improve_composition', english: 'Improve the composition by intelligently cropping and reframing', persian: 'بهبود ترکیب‌بندی با کراپ و قاب‌بندی هوشمند' },
        { id: 'add_vignette', english: 'Add a subtle, dark vignette around the edges', persian: 'افزودن وینیت تیره و ملایم در لبه‌ها' },
        { id: 'remove_background', english: 'Remove the background, keeping only the main subject', persian: 'حذف پس‌زمینه' },
        { id: 'upscale_4k', english: 'Upscale the image and enhance details for 4K resolution', persian: 'افزایش مقیاس و بهبود جزئیات برای رزولوشن 4K' },
        { id: 'remove_distractions', english: 'Intelligently remove distracting objects or people from the scene', persian: 'حذف هوشمند اشیاء یا افراد مزاحم از صحنه' },
    ],
  },
  {
    name: 'Character Design',
    prompts: [
      { 
        id: 'fantasy_knight', 
        english: 'Character design of a stoic fantasy knight in the style of dark souls. The armor is battle-worn with intricate engravings. Vertical composition with dramatic, low-key lighting.', 
        persian: 'طراحی کاراکتر شوالیه فانتزی به سبک دارک سولز' 
      },
      { 
        id: 'cyberpunk_hacker', 
        english: 'Design a cyberpunk hacker character inspired by Ghost in the Shell. The style is sleek and futuristic, featuring neon-lit environments and cybernetic enhancements. Horizontal composition.', 
        persian: 'طراحی کاراکتر هکر سایبرپانک به سبک Ghost in the Shell' 
      },
      { 
        id: 'anime_magical_girl', 
        english: 'Design an anime magical girl in the style of Sailor Moon. The character has vibrant, pastel-colored hair and a frilly outfit. The background is sparkly and energetic. Vertical composition.', 
        persian: 'طراحی دختر جادویی انیمه‌ای به سبک Sailor Moon' 
      },
      { 
        id: 'pixar_adventurer', 
        english: 'Character design of a friendly, curious adventurer in the style of Pixar animation. The design features expressive eyes and soft, rounded shapes. Harmonious, bright colors.', 
        persian: 'طراحی کاراکتر ماجراجو به سبک انیمیشن پیکسار' 
      },
      { 
        id: 'steampunk_inventor', 
        english: 'Design a steampunk inventor character with brass goggles and intricate clockwork gadgets. The style is Victorian-era industrial with a creative twist. Cohesive spatial design.', 
        persian: 'طراحی کاراکتر مخترع استیم‌پانک' 
      },
       { 
        id: 'noir_detective', 
        english: 'Character concept for a film noir detective. A silhouette in a foggy, rain-slicked city street, illuminated by a single streetlamp. Black and white, high contrast.', 
        persian: 'کانسپت کارآگاه فیلم نوآر در خیابان بارانی' 
      },
       { 
        id: 'post_apocalyptic_survivor', 
        english: 'Design a post-apocalyptic survivor. Weathered clothing, carrying makeshift gear. The background is a desolate, overgrown urban ruin. Muted, gritty color palette.', 
        persian: 'طراحی بازمانده پسا-آخرالزمانی در خرابه‌های شهر' 
      },
    ],
  }
];

export const ANALYZE_PROMPT: Prompt = {
  id: 'analyze',
  english: 'Analyze this image and apply professional-grade edits to enhance its quality for use on a website or social media profile. Improve lighting, color balance, and overall composition.',
  persian: 'این عکس را آنالیز کن و بهترین ادیت را برای استفاده در وبسایت یا پروفایل اعمال کن'
};