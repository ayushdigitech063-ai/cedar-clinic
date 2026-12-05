import { implantsPost } from "./blog-post-implants";
import { whiteningPost } from "./blog-post-whitening";
import { bouhadibaPost } from "./blog-post-bouhadiba";
export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: { lead?: string; text: string }[] }
  | { type: "link"; text: string; linkText: string; to: string; after?: string };

export type PostContent = {
  title: string;
  intro: string;
  blocks: Block[];
};

export type PostKey = "whyDental" | "rootCanal" | "acneScars" | "pcos" | "cholesterol" | "bouhadiba" | "implants" | "whitening";
export type Locale = "en" | "es" | "ar" | "fr";

export const blogPosts: Record<PostKey, Partial<Record<Locale, PostContent>>> = {
  whyDental: {
    en: {
      title: "Why Regular Dental Care Is Crucial for Our Health",
      intro:
        "When most people think about dental visits, they picture a quick cleaning or a fix for a toothache. But oral health is far more connected to your overall wellbeing than most people realize. Regular dental care isn't just about a bright smile. It's a key part of protecting your whole body from a range of health problems.",
      blocks: [
        { type: "p", text: "At Cedar Clinic, we see firsthand how consistent dental checkups help patients avoid pain, expensive treatments, and complications down the road. Here's why making dental care a habit, not an afterthought, matters so much." },
        { type: "h2", text: "1. Your Mouth Is a Window to Your Body" },
        { type: "p", text: "Many systemic health conditions show early warning signs in the mouth. Swollen or bleeding gums, persistent bad breath, or unusual sores can be some of the first indicators of issues like diabetes, vitamin deficiencies, or immune system disorders. A dentist trained to spot these signs can catch problems early, often before they become serious." },
        { type: "h2", text: "2. Preventing Gum Disease" },
        { type: "p", text: "Gum disease (periodontal disease) develops slowly and quietly. In its early stage, known as gingivitis, symptoms are mild: some redness or slight bleeding when you brush. Left untreated, it can progress into periodontitis, which damages the tissue and bone supporting your teeth and can eventually lead to tooth loss." },
        { type: "p", text: "Regular cleanings remove plaque and tartar buildup that brushing at home simply can't reach, stopping gum disease before it starts or halting its progress if it's already begun." },
        { type: "h2", text: "3. The Link Between Oral Health and Heart Disease" },
        { type: "p", text: "Research has repeatedly pointed to a connection between gum disease and cardiovascular problems. The bacteria and inflammation associated with periodontal disease are believed to contribute to the buildup of plaque in the arteries, potentially raising the risk of heart disease and stroke. Keeping your gums healthy is one more way of protecting your heart." },
        { type: "h2", text: "4. Catching Problems Early Saves Money and Pain" },
        { type: "p", text: "A small cavity is a simple, inexpensive fix. Left unchecked, that same cavity can turn into a root canal, or worse, an extraction (both more invasive, more costly, and more uncomfortable than a routine filling would have been)." },
        { type: "p", text: "Routine checkups, typically every six months, allow your dentist to catch decay, cracks, or infections while they're still minor issues, rather than emergencies." },
        { type: "h2", text: "5. Oral Health and Diabetes Go Hand in Hand" },
        { type: "p", text: "The relationship between diabetes and gum disease runs both ways. Diabetes makes people more susceptible to infections, including gum disease, while severe gum disease can make it harder to control blood sugar levels. For patients managing diabetes, regular dental visits are an important part of overall disease management, not just a separate concern." },
        { type: "h2", text: "6. Fresh Breath and Confidence" },
        { type: "p", text: "Beyond the deeper health implications, there's a simpler, everyday reason to prioritize dental care: confidence. Chronic bad breath, stained teeth, or visible decay can affect how comfortable you feel in social and professional situations. Regular cleanings and checkups keep your smile, and your confidence, in good shape." },
        { type: "h2", text: "7. Protecting Children's Long-Term Health" },
        { type: "p", text: "Dental habits formed in childhood tend to last a lifetime. Regular checkups for children help catch developmental issues early, prevent cavities in baby teeth (which can affect the health of permanent teeth), and build the foundation for a lifetime of good oral hygiene." },
        { type: "h2", text: "How Often Should You Visit the Dentist?" },
        { type: "p", text: "For most people, a checkup and cleaning every six months is the standard recommendation. However, some patients, particularly those with gum disease, diabetes, or a history of dental issues, may benefit from more frequent visits. Your dentist can help determine the right schedule for your specific needs." },
        { type: "h2", text: "Take the First Step Toward Better Oral Health" },
        { type: "p", text: "Regular dental care is one of the simplest, most effective investments you can make in your long-term health. It's not just about your teeth. It's about your heart, your immune system, and your overall quality of life." },
        { type: "p", text: "If it's been a while since your last checkup, there's no better time to book one. Our team at Cedar Clinic is here to help you build a dental care routine that keeps you healthy, comfortable, and confident." },
        { type: "p", text: "Ready to schedule your appointment? Contact Cedar Clinic today to book your next dental checkup." },
      ],
    },
    es: {
      title: "Por qué el cuidado dental regular es fundamental para nuestra salud",
      intro:
        "Cuando la mayoría de las personas piensa en las visitas al dentista, imagina una limpieza rápida o la solución para un dolor de muelas. Pero la salud bucal está mucho más conectada con tu bienestar general de lo que la mayoría cree. El cuidado dental regular no se trata solo de una sonrisa brillante. Es una parte clave para proteger todo tu cuerpo de una serie de problemas de salud.",
      blocks: [
        { type: "p", text: "En Cedar Clinic vemos de primera mano cómo los controles dentales constantes ayudan a los pacientes a evitar dolor, tratamientos costosos y complicaciones a futuro. Estas son las razones por las que convertir el cuidado dental en un hábito, y no en algo secundario, importa tanto." },
        { type: "h2", text: "Tu boca es una ventana a tu cuerpo" },
        { type: "p", text: "Muchas afecciones de salud sistémicas muestran señales de alerta tempranas en la boca. Encías inflamadas o sangrantes, mal aliento persistente o llagas inusuales pueden ser algunos de los primeros indicios de problemas como diabetes, deficiencias vitamínicas o trastornos del sistema inmunitario. Un dentista capacitado para detectar estas señales puede identificar problemas de forma temprana, a menudo antes de que se vuelvan graves." },
        { type: "h2", text: "Prevenir la enfermedad de las encías" },
        { type: "p", text: "La enfermedad de las encías (enfermedad periodontal) se desarrolla de forma lenta y silenciosa. En su etapa inicial, conocida como gingivitis, los síntomas son leves: algo de enrojecimiento o un ligero sangrado al cepillarte. Si no se trata, puede avanzar hacia una periodontitis, que daña el tejido y el hueso que sostienen los dientes y, con el tiempo, puede provocar la pérdida de piezas dentales." },
        { type: "p", text: "Las limpiezas regulares eliminan la placa y el sarro acumulados que el cepillado en casa simplemente no puede alcanzar, deteniendo la enfermedad de las encías antes de que comience o frenando su avance si ya se ha iniciado." },
        { type: "h2", text: "La relación entre la salud bucal y las enfermedades del corazón" },
        { type: "p", text: "Las investigaciones han señalado en repetidas ocasiones una conexión entre la enfermedad de las encías y los problemas cardiovasculares. Se cree que las bacterias y la inflamación asociadas a la enfermedad periodontal contribuyen a la acumulación de placa en las arterias, lo que podría aumentar el riesgo de enfermedad cardíaca y accidente cerebrovascular. Mantener las encías sanas es una forma más de proteger tu corazón." },
        { type: "h2", text: "Detectar los problemas a tiempo ahorra dinero y dolor" },
        { type: "p", text: "Una caries pequeña es una solución simple y económica. Si se deja sin tratar, esa misma caries puede convertirse en un tratamiento de conducto o, peor aún, en una extracción (ambos más invasivos, más costosos y más incómodos de lo que habría sido un empaste de rutina)." },
        { type: "p", text: "Los controles periódicos, por lo general cada seis meses, permiten que tu dentista detecte caries, fracturas o infecciones mientras aún son problemas menores, en lugar de emergencias." },
        { type: "h2", text: "La salud bucal y la diabetes van de la mano" },
        { type: "p", text: "La relación entre la diabetes y la enfermedad de las encías funciona en ambos sentidos. La diabetes hace que las personas sean más propensas a las infecciones, incluida la enfermedad de las encías, mientras que una enfermedad de las encías grave puede dificultar el control de los niveles de azúcar en sangre. Para los pacientes que manejan la diabetes, las visitas dentales regulares son una parte importante del control general de la enfermedad, no una preocupación aparte." },
        { type: "h2", text: "Aliento fresco y confianza" },
        { type: "p", text: "Más allá de las implicaciones de salud más profundas, hay una razón más sencilla y cotidiana para priorizar el cuidado dental: la confianza. El mal aliento crónico, los dientes manchados o las caries visibles pueden afectar lo cómodo que te sientes en situaciones sociales y profesionales. Las limpiezas y los controles regulares mantienen tu sonrisa, y tu confianza, en buena forma." },
        { type: "h2", text: "Proteger la salud de los niños a largo plazo" },
        { type: "p", text: "Los hábitos dentales que se forman en la infancia suelen durar toda la vida. Los controles regulares en los niños ayudan a detectar problemas de desarrollo de forma temprana, prevenir caries en los dientes de leche (que pueden afectar la salud de los dientes permanentes) y construir la base para toda una vida de buena higiene bucal." },
        { type: "h2", text: "¿Con qué frecuencia debes visitar al dentista?" },
        { type: "p", text: "Para la mayoría de las personas, un control y una limpieza cada seis meses es la recomendación estándar. Sin embargo, algunos pacientes, en particular quienes tienen enfermedad de las encías, diabetes o antecedentes de problemas dentales, pueden beneficiarse de visitas más frecuentes. Tu dentista puede ayudarte a determinar el calendario adecuado para tus necesidades específicas." },
        { type: "h2", text: "Da el primer paso hacia una mejor salud bucal" },
        { type: "p", text: "El cuidado dental regular es una de las inversiones más simples y eficaces que puedes hacer en tu salud a largo plazo. No se trata solo de tus dientes. Se trata de tu corazón, tu sistema inmunitario y tu calidad de vida en general." },
        { type: "p", text: "Si ha pasado un tiempo desde tu último control, no hay mejor momento para reservar uno. Nuestro equipo en Cedar Clinic está aquí para ayudarte a crear una rutina de cuidado dental que te mantenga sano, cómodo y seguro de ti mismo." },
        { type: "p", text: "¿Listo para reservar tu cita? Contacta hoy mismo con Cedar Clinic para agendar tu próximo control dental." },
      ],
    },
    ar: {
      title: "لماذا تُعدّ العناية المنتظمة بالأسنان ضرورية لصحتنا",
      intro:
        "عندما يفكر معظم الناس في زيارات طبيب الأسنان، يتخيلون تنظيفًا سريعًا أو علاجًا لألم في الأسنان. لكن صحة الفم مرتبطة بصحتك العامة أكثر بكثير مما يدركه معظم الناس. فالعناية المنتظمة بالأسنان لا تتعلق فقط بابتسامة مشرقة، بل هي جزء أساسي من حماية جسمك بالكامل من مجموعة من المشكلات الصحية.",
      blocks: [
        { type: "p", text: "في عيادة سيدر نرى بأنفسنا كيف تساعد الفحوصات المنتظمة للأسنان المرضى على تجنّب الألم والعلاجات المكلفة والمضاعفات مستقبلًا. وفيما يلي أسباب أهمية جعل العناية بالأسنان عادة ثابتة، لا أمرًا ثانويًا." },
        { type: "h2", text: "فمك نافذة على جسدك" },
        { type: "p", text: "تظهر العديد من الحالات الصحية الجهازية علامات تحذيرية مبكرة في الفم. فاللثة المتورمة أو النازفة، ورائحة الفم الكريهة المستمرة، أو التقرحات غير المعتادة قد تكون من أولى المؤشرات على مشكلات مثل السكري أو نقص الفيتامينات أو اضطرابات الجهاز المناعي. وطبيب الأسنان المدرَّب على رصد هذه العلامات يستطيع اكتشاف المشكلات مبكرًا، غالبًا قبل أن تتفاقم." },
        { type: "h2", text: "الوقاية من أمراض اللثة" },
        { type: "p", text: "تتطور أمراض اللثة (الأمراض اللثوية) ببطء وبهدوء. في مرحلتها المبكرة، المعروفة بالتهاب اللثة، تكون الأعراض خفيفة: بعض الاحمرار أو نزيف بسيط عند التنظيف بالفرشاة. وإذا تُركت دون علاج، فقد تتطور إلى التهاب دواعم السن، الذي يُلحق الضرر بالأنسجة والعظم الداعمين للأسنان وقد يؤدي في النهاية إلى فقدان الأسنان." },
        { type: "p", text: "يزيل التنظيف المنتظم البلاك والجير المتراكمين اللذين لا يمكن للتنظيف المنزلي بالفرشاة الوصول إليهما، ما يوقف أمراض اللثة قبل أن تبدأ أو يحدّ من تقدمها إذا كانت قد بدأت بالفعل." },
        { type: "h2", text: "العلاقة بين صحة الفم وأمراض القلب" },
        { type: "p", text: "أشارت الأبحاث مرارًا إلى وجود صلة بين أمراض اللثة ومشكلات القلب والأوعية الدموية. ويُعتقد أن البكتيريا والالتهاب المرتبطين بالأمراض اللثوية يسهمان في تراكم البلاك في الشرايين، ما قد يرفع خطر الإصابة بأمراض القلب والسكتة الدماغية. والحفاظ على صحة لثتك وسيلة إضافية لحماية قلبك." },
        { type: "h2", text: "اكتشاف المشكلات مبكرًا يوفّر المال ويجنّبك الألم" },
        { type: "p", text: "التسوّس الصغير علاجه بسيط وغير مكلف. أما إذا تُرك دون متابعة، فقد يتحول التسوّس نفسه إلى علاج لجذر السن، أو الأسوأ من ذلك، إلى خلع (وكلاهما أكثر تدخلًا وأعلى كلفة وأكثر إزعاجًا مما كان سيكون عليه حشو روتيني)." },
        { type: "p", text: "تتيح الفحوصات الدورية، عادة كل ستة أشهر، لطبيب أسنانك اكتشاف التسوّس أو التشققات أو العدوى وهي لا تزال مشكلات بسيطة، بدلًا من أن تصبح حالات طارئة." },
        { type: "h2", text: "صحة الفم والسكري مرتبطان معًا" },
        { type: "p", text: "العلاقة بين السكري وأمراض اللثة تسير في الاتجاهين. فالسكري يجعل الأشخاص أكثر عرضة للعدوى، بما فيها أمراض اللثة، بينما يمكن لأمراض اللثة الشديدة أن تزيد صعوبة التحكم في مستويات السكر في الدم. وبالنسبة للمرضى الذين يتعايشون مع السكري، تُعدّ زيارات الأسنان المنتظمة جزءًا مهمًا من إدارة المرض بشكل عام، وليست مسألة منفصلة." },
        { type: "h2", text: "نفَس منعش وثقة بالنفس" },
        { type: "p", text: "إلى جانب الآثار الصحية الأعمق، هناك سبب أبسط ويومي لإعطاء الأولوية للعناية بالأسنان: الثقة بالنفس. فرائحة الفم الكريهة المزمنة أو الأسنان المصبوغة أو التسوّس الظاهر قد تؤثر في مدى شعورك بالراحة في المواقف الاجتماعية والمهنية. والتنظيف والفحوصات المنتظمة تحافظ على ابتسامتك وثقتك في حالة جيدة." },
        { type: "h2", text: "حماية صحة الأطفال على المدى الطويل" },
        { type: "p", text: "غالبًا ما تدوم العادات المتعلقة بالأسنان التي تتكوّن في الطفولة مدى الحياة. وتساعد الفحوصات المنتظمة للأطفال على اكتشاف مشكلات النمو مبكرًا، والوقاية من تسوّس الأسنان اللبنية (الذي قد يؤثر في صحة الأسنان الدائمة)، وبناء أساس متين لعادات نظافة فموية جيدة تدوم مدى الحياة." },
        { type: "h2", text: "كم مرة يجب أن تزور طبيب الأسنان؟" },
        { type: "p", text: "بالنسبة لمعظم الناس، يُعدّ إجراء فحص وتنظيف كل ستة أشهر هو التوصية المعتادة. غير أن بعض المرضى، وخاصة من يعانون من أمراض اللثة أو السكري أو لديهم تاريخ من المشكلات السنية، قد يستفيدون من زيارات أكثر تكرارًا. ويمكن لطبيب أسنانك مساعدتك في تحديد الجدول المناسب لاحتياجاتك الخاصة." },
        { type: "h2", text: "اتخذ الخطوة الأولى نحو صحة فموية أفضل" },
        { type: "p", text: "العناية المنتظمة بالأسنان من أبسط الاستثمارات وأكثرها فاعلية التي يمكنك تقديمها لصحتك على المدى الطويل. فالأمر لا يتعلق بأسنانك فحسب، بل يتعلق بقلبك وجهازك المناعي وجودة حياتك بشكل عام." },
        { type: "p", text: "إذا مضى وقت طويل منذ آخر فحص لك، فلا يوجد وقت أفضل من الآن لحجز موعد. وفريقنا في عيادة سيدر هنا لمساعدتك في بناء روتين للعناية بالأسنان يبقيك بصحة جيدة ومرتاحًا وواثقًا." },
        { type: "p", text: "هل أنت مستعد لحجز موعدك؟ تواصل مع عيادة سيدر اليوم لحجز فحص أسنانك القادم." },
      ],
    },
    fr: {
      title: "Pourquoi des soins dentaires réguliers sont essentiels pour notre santé",
      intro:
        "Quand la plupart des gens pensent aux visites chez le dentiste, ils imaginent un simple détartrage ou le traitement d'une rage de dents. Pourtant, la santé bucco-dentaire est bien plus liée à votre bien-être général que la plupart des gens ne l'imaginent. Les soins dentaires réguliers ne se résument pas à un joli sourire. Ils constituent un élément clé pour protéger l'ensemble de votre corps face à toute une série de problèmes de santé.",
      blocks: [
        { type: "p", text: "À Cedar Clinic, nous constatons directement à quel point des contrôles dentaires réguliers aident les patients à éviter la douleur, les traitements coûteux et les complications futures. Voici pourquoi il est si important de faire des soins dentaires une habitude, et non une préoccupation secondaire." },
        { type: "h2", text: "Votre bouche est une fenêtre sur votre corps" },
        { type: "p", text: "De nombreuses affections générales laissent apparaître des signes d'alerte précoces dans la bouche. Des gencives enflées ou qui saignent, une mauvaise haleine persistante ou des plaies inhabituelles peuvent compter parmi les premiers signes de problèmes comme le diabète, des carences en vitamines ou des troubles du système immunitaire. Un dentiste formé à repérer ces signes peut détecter les problèmes tôt, souvent avant qu'ils ne deviennent graves." },
        { type: "h2", text: "Prévenir les maladies des gencives" },
        { type: "p", text: "La maladie des gencives (maladie parodontale) se développe lentement et discrètement. À son stade précoce, appelé gingivite, les symptômes sont légers: quelques rougeurs ou un léger saignement au brossage. Sans traitement, elle peut évoluer en parodontite, qui endommage les tissus et l'os soutenant les dents et peut finir par entraîner la perte des dents." },
        { type: "p", text: "Les détartrages réguliers éliminent la plaque et le tartre accumulés que le brossage à la maison ne peut tout simplement pas atteindre, stoppant la maladie des gencives avant qu'elle ne s'installe ou freinant sa progression si elle a déjà commencé." },
        { type: "h2", text: "Le lien entre la santé bucco-dentaire et les maladies cardiaques" },
        { type: "p", text: "Les recherches ont maintes fois mis en évidence un lien entre la maladie des gencives et les problèmes cardiovasculaires. On pense que les bactéries et l'inflammation associées à la maladie parodontale contribuent à l'accumulation de plaque dans les artères, ce qui pourrait augmenter le risque de maladie cardiaque et d'accident vasculaire cérébral. Garder des gencives saines est un moyen supplémentaire de protéger votre cœur." },
        { type: "h2", text: "Détecter les problèmes tôt fait économiser de l'argent et de la douleur" },
        { type: "p", text: "Une petite carie se soigne simplement et à moindre coût. Négligée, cette même carie peut se transformer en traitement de canal ou, pire encore, en extraction (deux interventions plus invasives, plus coûteuses et plus inconfortables qu'un simple plombage de routine)." },
        { type: "p", text: "Les contrôles réguliers, en général tous les six mois, permettent à votre dentiste de repérer les caries, les fissures ou les infections tant qu'elles ne sont encore que des problèmes mineurs, plutôt que des urgences." },
        { type: "h2", text: "La santé bucco-dentaire et le diabète vont de pair" },
        { type: "p", text: "La relation entre le diabète et la maladie des gencives fonctionne dans les deux sens. Le diabète rend les personnes plus vulnérables aux infections, y compris aux maladies des gencives, tandis qu'une maladie des gencives sévère peut compliquer le contrôle de la glycémie. Pour les patients qui vivent avec le diabète, les visites dentaires régulières sont un élément important de la prise en charge globale de la maladie, et non une préoccupation à part." },
        { type: "h2", text: "Une haleine fraîche et de la confiance" },
        { type: "p", text: "Au-delà des enjeux de santé plus profonds, il existe une raison plus simple et plus quotidienne de donner la priorité aux soins dentaires: la confiance en soi. Une mauvaise haleine chronique, des dents tachées ou des caries visibles peuvent nuire à votre aisance dans les situations sociales et professionnelles. Des détartrages et des contrôles réguliers gardent votre sourire, et votre confiance, en bonne forme." },
        { type: "h2", text: "Protéger la santé des enfants sur le long terme" },
        { type: "p", text: "Les habitudes dentaires prises dans l'enfance ont tendance à durer toute la vie. Les contrôles réguliers chez les enfants aident à détecter tôt les problèmes de développement, à prévenir les caries sur les dents de lait (qui peuvent affecter la santé des dents définitives) et à poser les bases d'une bonne hygiène bucco-dentaire pour toute la vie." },
        { type: "h2", text: "À quelle fréquence faut-il consulter le dentiste?" },
        { type: "p", text: "Pour la plupart des gens, un contrôle et un détartrage tous les six mois constituent la recommandation habituelle. Cependant, certains patients, en particulier ceux qui souffrent de maladie des gencives, de diabète ou qui ont des antécédents de problèmes dentaires, peuvent tirer profit de visites plus fréquentes. Votre dentiste peut vous aider à déterminer le rythme adapté à vos besoins spécifiques." },
        { type: "h2", text: "Faites le premier pas vers une meilleure santé bucco-dentaire" },
        { type: "p", text: "Les soins dentaires réguliers comptent parmi les investissements les plus simples et les plus efficaces que vous puissiez faire pour votre santé à long terme. Il ne s'agit pas seulement de vos dents. Il s'agit de votre cœur, de votre système immunitaire et de votre qualité de vie en général." },
        { type: "p", text: "Si votre dernier contrôle remonte à un certain temps, il n'y a pas de meilleur moment pour en prendre un. Notre équipe à Cedar Clinic est là pour vous aider à mettre en place une routine de soins dentaires qui vous garde en bonne santé, à l'aise et confiant." },
        { type: "p", text: "Prêt à prendre rendez-vous? Contactez Cedar Clinic dès aujourd'hui pour planifier votre prochain contrôle dentaire." },
      ],
    },
  },

  rootCanal: {
    en: {
      title: "Signs You May Need a Root Canal (And What to Expect)",
      intro:
        "Few dental terms cause as much anxiety as 'root canal.' But in reality, a root canal is one of the most effective ways to save a damaged tooth and relieve pain, not cause it. Understanding the warning signs early can mean a faster, simpler treatment and a tooth that lasts for years to come.",
      blocks: [
        { type: "p", text: "At Cedar Clinic, we help patients across Kuwait recognize these signs early and walk them through the process with clear, honest guidance from consultation to recovery." },
        { type: "h2", text: "What Is a Root Canal, Exactly?" },
        { type: "p", text: "Inside every tooth is a soft tissue called pulp, made up of nerves, blood vessels, and connective tissue. When this pulp becomes infected or inflamed, usually due to deep decay, a cracked tooth, or repeated dental procedures, it can cause significant pain and, left untreated, lead to a serious infection or abscess." },
        { type: "p", text: "A root canal treatment removes the damaged pulp, cleans and disinfects the inside of the tooth, and seals it to prevent further infection. The tooth is then typically restored with a filling or crown, allowing you to keep your natural tooth rather than losing it to extraction." },
        { type: "h2", text: "Common Signs You May Need a Root Canal" },
        {
          type: "ul",
          items: [
            { lead: "Persistent or severe tooth pain.", text: "Pain that lingers, especially pain that throbs or worsens when you bite down or apply pressure, is one of the clearest signals that something is wrong beneath the surface of the tooth." },
            { lead: "Sensitivity to hot and cold that doesn't fade.", text: "Occasional sensitivity is normal. But if the sharp discomfort lingers well after the hot or cold stimulus is gone, it may indicate that the nerve inside the tooth is damaged or infected." },
            { lead: "Swollen or tender gums.", text: "Swelling near a specific tooth, sometimes accompanied by tenderness or a small bump on the gum (an abscess), often points to an infection that has spread beyond the tooth itself." },
            { lead: "Tooth discoloration.", text: "A tooth that has darkened or turned gray compared to the teeth around it can be a sign that the internal pulp has been damaged, often due to trauma or deep decay." },
            { lead: "A cracked or chipped tooth.", text: "Cracks and chips don't just affect appearance. They can expose the inner pulp to bacteria, increasing the risk of infection over time even if there's no immediate pain." },
            { lead: "Pain that comes and goes.", text: "Some infections don't cause constant pain. Instead, discomfort may appear and disappear over days or weeks. This doesn't mean the problem has resolved. It usually means the infection is still present and needs treatment." },
          ],
        },
        { type: "h2", text: "What Happens If You Ignore These Signs?" },
        { type: "p", text: "Delaying treatment doesn't make the underlying issue disappear. Untreated infections can spread to the jawbone, surrounding teeth, and in some cases, other parts of the body. What could have been a straightforward root canal often turns into a more complex and costly procedure, or results in the loss of the tooth entirely." },
        { type: "h2", text: "What to Expect During Treatment" },
        { type: "p", text: "A modern root canal is far more comfortable than its reputation suggests. At Cedar Clinic, the process typically involves:" },
        {
          type: "ul",
          items: [
            { text: "Diagnosis and imaging to confirm the extent of the damage" },
            { text: "Local anesthesia to ensure a pain-free procedure" },
            { text: "Removal of the infected pulp and thorough cleaning of the tooth's interior" },
            { text: "Sealing the tooth to prevent future infection" },
            { text: "Restoration with a filling or crown to restore strength and function" },
          ],
        },
        { type: "p", text: "Most patients report feeling little to no discomfort during the procedure itself, and any post-treatment sensitivity typically resolves within a few days." },
        { type: "h2", text: "Protecting Your Smile Starts With Early Action" },
        { type: "p", text: "The earlier a root canal issue is identified, the simpler and more predictable the treatment tends to be. If you're experiencing any of the signs above, don't wait for the pain to become unbearable." },
        { type: "p", text: "Concerned about a tooth? Book a consultation with Cedar Clinic and let our team assess whether a root canal, or a simpler treatment, is right for you." },
      ],
    },
    es: {
      title: "Señales de que podrías necesitar una endodoncia (y qué esperar)",
      intro:
        "Pocos términos dentales generan tanta ansiedad como \"tratamiento de conducto\". Pero en realidad, un tratamiento de conducto (endodoncia) es una de las formas más eficaces de salvar un diente dañado y aliviar el dolor, no de causarlo. Reconocer las señales de alerta a tiempo puede significar un tratamiento más rápido y sencillo, y un diente que dure muchos años.",
      blocks: [
        { type: "p", text: "En Cedar Clinic ayudamos a pacientes de todo Kuwait a reconocer estas señales de forma temprana y los acompañamos durante todo el proceso con orientación clara y honesta, desde la consulta hasta la recuperación." },
        { type: "h2", text: "¿Qué es exactamente un tratamiento de conducto?" },
        { type: "p", text: "Dentro de cada diente hay un tejido blando llamado pulpa, formado por nervios, vasos sanguíneos y tejido conectivo. Cuando esta pulpa se infecta o se inflama, por lo general debido a una caries profunda, un diente fracturado o procedimientos dentales repetidos, puede causar un dolor considerable y, si no se trata, provocar una infección grave o un absceso." },
        { type: "p", text: "Un tratamiento de conducto elimina la pulpa dañada, limpia y desinfecta el interior del diente y lo sella para evitar futuras infecciones. Luego, el diente suele restaurarse con un empaste o una corona, lo que te permite conservar tu diente natural en lugar de perderlo por una extracción." },
        { type: "h2", text: "Señales comunes de que podrías necesitar un tratamiento de conducto" },
        {
          type: "ul",
          items: [
            { lead: "Dolor dental persistente o intenso.", text: "El dolor que no desaparece, en especial el que palpita o empeora al morder o al aplicar presión, es una de las señales más claras de que algo anda mal bajo la superficie del diente." },
            { lead: "Sensibilidad al calor y al frío que no desaparece.", text: "La sensibilidad ocasional es normal. Pero si la molestia aguda persiste mucho después de retirar el estímulo caliente o frío, puede indicar que el nervio dentro del diente está dañado o infectado." },
            { lead: "Encías inflamadas o sensibles.", text: "La hinchazón cerca de un diente en particular, a veces acompañada de sensibilidad o de un pequeño bulto en la encía (un absceso), suele apuntar a una infección que se ha extendido más allá del propio diente." },
            { lead: "Decoloración del diente.", text: "Un diente que se ha oscurecido o ha adquirido un tono grisáceo en comparación con los que lo rodean puede ser señal de que la pulpa interna está dañada, a menudo debido a un traumatismo o a una caries profunda." },
            { lead: "Un diente fracturado o astillado.", text: "Las fracturas y las astillas no solo afectan la apariencia. Pueden exponer la pulpa interna a las bacterias, aumentando con el tiempo el riesgo de infección incluso si no hay dolor inmediato." },
            { lead: "Dolor que aparece y desaparece.", text: "Algunas infecciones no causan dolor constante. En cambio, la molestia puede aparecer y desaparecer durante días o semanas. Esto no significa que el problema se haya resuelto. Por lo general, significa que la infección sigue presente y necesita tratamiento." },
          ],
        },
        { type: "h2", text: "¿Qué pasa si ignoras estas señales?" },
        { type: "p", text: "Retrasar el tratamiento no hace que el problema de fondo desaparezca. Las infecciones no tratadas pueden extenderse al hueso maxilar, a los dientes vecinos y, en algunos casos, a otras partes del cuerpo. Lo que podría haber sido un tratamiento de conducto sencillo suele convertirse en un procedimiento más complejo y costoso, o termina en la pérdida total del diente." },
        { type: "h2", text: "Qué esperar durante el tratamiento" },
        { type: "p", text: "Un tratamiento de conducto moderno es mucho más cómodo de lo que sugiere su reputación. En Cedar Clinic, el proceso suele incluir:" },
        {
          type: "ul",
          items: [
            { text: "Diagnóstico e imágenes para confirmar el alcance del daño" },
            { text: "Anestesia local para garantizar un procedimiento sin dolor" },
            { text: "Extracción de la pulpa infectada y limpieza minuciosa del interior del diente" },
            { text: "Sellado del diente para evitar futuras infecciones" },
            { text: "Restauración con un empaste o una corona para devolver la fuerza y la función" },
          ],
        },
        { type: "p", text: "La mayoría de los pacientes afirma sentir poca o ninguna molestia durante el procedimiento en sí, y cualquier sensibilidad posterior al tratamiento suele desaparecer en pocos días." },
        { type: "h2", text: "Proteger tu sonrisa empieza por actuar a tiempo" },
        { type: "p", text: "Cuanto antes se identifique un problema que requiera un tratamiento de conducto, más simple y predecible tiende a ser el tratamiento. Si presentas alguna de las señales anteriores, no esperes a que el dolor se vuelva insoportable." },
        { type: "p", text: "¿Te preocupa un diente? Reserva una consulta con Cedar Clinic y deja que nuestro equipo evalúe si un tratamiento de conducto, o un tratamiento más sencillo, es el adecuado para ti." },
      ],
    },
    ar: {
      title: "علامات قد تدل على حاجتك لعلاج جذور الأسنان (وما الذي تتوقعه)",
      intro:
        "قليلة هي المصطلحات في طب الأسنان التي تثير القلق مثل \"علاج جذور الأسنان\". لكن في الحقيقة، يُعدّ علاج جذور الأسنان من أكثر الطرق فاعلية لإنقاذ سن متضرر وتخفيف الألم، لا التسبب فيه. وإدراك العلامات التحذيرية مبكرًا قد يعني علاجًا أسرع وأبسط، وسنًّا يدوم لسنوات قادمة.",
      blocks: [
        { type: "p", text: "في عيادة سيدر نساعد المرضى في مختلف أنحاء الكويت على التعرّف على هذه العلامات مبكرًا، ونرافقهم خطوة بخطوة خلال العملية بإرشاد واضح وصادق، من الاستشارة حتى التعافي." },
        { type: "h2", text: "ما هو علاج جذور الأسنان بالضبط؟" },
        { type: "p", text: "يوجد داخل كل سن نسيج رخو يُسمى اللبّ، يتكوّن من أعصاب وأوعية دموية ونسيج ضام. وعندما يُصاب هذا اللبّ بالعدوى أو الالتهاب، عادة بسبب تسوّس عميق أو سن مشقوق أو إجراءات سنية متكررة، فقد يسبب ألمًا كبيرًا، وإذا تُرك دون علاج، قد يؤدي إلى عدوى خطيرة أو خرّاج." },
        { type: "p", text: "يزيل علاج جذور الأسنان اللبّ المتضرر، وينظّف داخل السن ويعقّمه، ثم يغلقه لمنع حدوث عدوى لاحقة. بعد ذلك يُرمَّم السن عادة بحشوة أو تاج، ما يتيح لك الاحتفاظ بسنّك الطبيعي بدلًا من فقدانه بالخلع." },
        { type: "h2", text: "علامات شائعة قد تدل على حاجتك لعلاج جذور الأسنان" },
        {
          type: "ul",
          items: [
            { lead: "ألم مستمر أو شديد في الأسنان.", text: "الألم الذي لا يزول، خاصة الألم النابض أو الذي يزداد سوءًا عند العض أو الضغط، من أوضح المؤشرات على وجود خلل تحت سطح السن." },
            { lead: "حساسية للحرارة والبرودة لا تزول.", text: "الحساسية العابرة أمر طبيعي. لكن إذا استمر الانزعاج الحاد لفترة طويلة بعد زوال المؤثر الحار أو البارد، فقد يشير ذلك إلى تضرر العصب داخل السن أو إصابته بالعدوى." },
            { lead: "لثة متورمة أو مؤلمة.", text: "التورم قرب سن معيّن، مصحوبًا أحيانًا بألم عند اللمس أو نتوء صغير على اللثة (خرّاج)، غالبًا ما يشير إلى عدوى انتشرت خارج السن نفسه." },
            { lead: "تغيّر لون السن.", text: "السن الذي يصبح داكنًا أو يميل إلى الرمادي مقارنة بالأسنان المحيطة به قد يكون علامة على تضرر اللبّ الداخلي، غالبًا نتيجة إصابة أو تسوّس عميق." },
            { lead: "سن مشقوق أو مكسور.", text: "الشقوق والكسور لا تؤثر في المظهر فحسب. فقد تُعرّض اللبّ الداخلي للبكتيريا، ما يزيد خطر العدوى مع الوقت حتى لو لم يكن هناك ألم فوري." },
            { lead: "ألم يأتي ويذهب.", text: "بعض حالات العدوى لا تسبب ألمًا مستمرًا. بل قد يظهر الانزعاج ويختفي على مدى أيام أو أسابيع. وهذا لا يعني أن المشكلة قد زالت. بل يعني عادة أن العدوى لا تزال موجودة وتحتاج إلى علاج." },
          ],
        },
        { type: "h2", text: "ماذا يحدث إذا تجاهلت هذه العلامات؟" },
        { type: "p", text: "تأجيل العلاج لا يجعل المشكلة الأساسية تختفي. فالعدوى غير المعالَجة قد تنتشر إلى عظم الفك والأسنان المجاورة، وفي بعض الحالات إلى أجزاء أخرى من الجسم. وما كان يمكن أن يكون علاجًا بسيطًا لجذور الأسنان كثيرًا ما يتحول إلى إجراء أكثر تعقيدًا وكلفة، أو ينتهي بفقدان السن بالكامل." },
        { type: "h2", text: "ما الذي تتوقعه أثناء العلاج" },
        { type: "p", text: "علاج جذور الأسنان الحديث أكثر راحة بكثير مما توحي به سمعته. في عيادة سيدر، تتضمن العملية عادة:" },
        {
          type: "ul",
          items: [
            { text: "التشخيص والتصوير لتأكيد مدى الضرر" },
            { text: "التخدير الموضعي لضمان إجراء خالٍ من الألم" },
            { text: "إزالة اللبّ المصاب وتنظيف داخل السن بدقة" },
            { text: "إغلاق السن لمنع حدوث عدوى مستقبلًا" },
            { text: "الترميم بحشوة أو تاج لاستعادة القوة والوظيفة" },
          ],
        },
        { type: "p", text: "يفيد معظم المرضى بأنهم يشعرون بقليل من الانزعاج أو لا يشعرون به إطلاقًا أثناء الإجراء نفسه، وعادة ما تزول أي حساسية بعد العلاج خلال أيام قليلة." },
        { type: "h2", text: "حماية ابتسامتك تبدأ بالتحرّك المبكر" },
        { type: "p", text: "كلما اكتُشفت مشكلة تستدعي علاج جذور الأسنان مبكرًا، كان العلاج أبسط وأكثر قابلية للتنبؤ. وإذا كنت تعاني من أي من العلامات السابقة، فلا تنتظر حتى يصبح الألم لا يُحتمل." },
        { type: "p", text: "هل يقلقك أحد أسنانك؟ احجز استشارة مع عيادة سيدر ودع فريقنا يقيّم ما إذا كان علاج جذور الأسنان، أو علاج أبسط، هو الخيار المناسب لك." },
      ],
    },
    fr: {
      title: "Les signes indiquant que vous pourriez avoir besoin d'un traitement de canal (et à quoi vous attendre)",
      intro:
        "Peu de termes dentaires suscitent autant d'anxiété que \"traitement de canal\". Pourtant, en réalité, un traitement de canal (traitement radiculaire) est l'un des moyens les plus efficaces de sauver une dent abîmée et de soulager la douleur, non de la provoquer. Repérer tôt les signes d'alerte peut se traduire par un traitement plus rapide et plus simple, et par une dent qui dure de nombreuses années.",
      blocks: [
        { type: "p", text: "À Cedar Clinic, nous aidons des patients dans tout le Koweït à reconnaître ces signes tôt et les accompagnons tout au long du processus avec des conseils clairs et honnêtes, de la consultation à la guérison." },
        { type: "h2", text: "Qu'est-ce qu'un traitement de canal, au juste?" },
        { type: "p", text: "À l'intérieur de chaque dent se trouve un tissu mou appelé pulpe, composé de nerfs, de vaisseaux sanguins et de tissu conjonctif. Lorsque cette pulpe s'infecte ou s'enflamme, généralement en raison d'une carie profonde, d'une dent fissurée ou d'interventions dentaires répétées, elle peut provoquer une douleur importante et, sans traitement, entraîner une infection grave ou un abcès." },
        { type: "p", text: "Un traitement de canal retire la pulpe abîmée, nettoie et désinfecte l'intérieur de la dent, puis la scelle pour prévenir toute nouvelle infection. La dent est ensuite généralement restaurée avec un plombage ou une couronne, ce qui vous permet de conserver votre dent naturelle plutôt que de la perdre par une extraction." },
        { type: "h2", text: "Signes fréquents indiquant que vous pourriez avoir besoin d'un traitement de canal" },
        {
          type: "ul",
          items: [
            { lead: "Une douleur dentaire persistante ou intense.", text: "Une douleur qui s'attarde, en particulier une douleur lancinante ou qui s'aggrave à la mastication ou sous la pression, est l'un des signaux les plus clairs d'un problème sous la surface de la dent." },
            { lead: "Une sensibilité au chaud et au froid qui ne s'estompe pas.", text: "Une sensibilité occasionnelle est normale. Mais si la gêne vive persiste bien après la disparition du stimulus chaud ou froid, cela peut indiquer que le nerf à l'intérieur de la dent est endommagé ou infecté." },
            { lead: "Des gencives enflées ou sensibles.", text: "Un gonflement près d'une dent précise, parfois accompagné d'une sensibilité ou d'une petite boule sur la gencive (un abcès), signale souvent une infection qui s'est propagée au-delà de la dent elle-même." },
            { lead: "Une décoloration de la dent.", text: "Une dent qui a foncé ou pris une teinte grise par rapport aux dents voisines peut être le signe que la pulpe interne est endommagée, souvent à la suite d'un traumatisme ou d'une carie profonde." },
            { lead: "Une dent fissurée ou ébréchée.", text: "Les fissures et les éclats n'affectent pas seulement l'apparence. Ils peuvent exposer la pulpe interne aux bactéries, augmentant avec le temps le risque d'infection même en l'absence de douleur immédiate." },
            { lead: "Une douleur qui va et vient.", text: "Certaines infections ne provoquent pas de douleur constante. La gêne peut plutôt apparaître et disparaître sur plusieurs jours ou semaines. Cela ne signifie pas que le problème est résolu. Cela veut généralement dire que l'infection est toujours présente et nécessite un traitement." },
          ],
        },
        { type: "h2", text: "Que se passe-t-il si vous ignorez ces signes?" },
        { type: "p", text: "Retarder le traitement ne fait pas disparaître le problème de fond. Les infections non traitées peuvent se propager à l'os de la mâchoire, aux dents voisines et, dans certains cas, à d'autres parties du corps. Ce qui aurait pu être un simple traitement de canal se transforme souvent en une intervention plus complexe et plus coûteuse, ou aboutit à la perte totale de la dent." },
        { type: "h2", text: "À quoi s'attendre pendant le traitement" },
        { type: "p", text: "Un traitement de canal moderne est bien plus confortable que sa réputation ne le laisse penser. À Cedar Clinic, le processus comprend généralement:" },
        {
          type: "ul",
          items: [
            { text: "Un diagnostic et une imagerie pour confirmer l'étendue des dégâts" },
            { text: "Une anesthésie locale pour garantir une intervention sans douleur" },
            { text: "Le retrait de la pulpe infectée et un nettoyage minutieux de l'intérieur de la dent" },
            { text: "Le scellement de la dent pour prévenir une infection future" },
            { text: "La restauration avec un plombage ou une couronne pour retrouver solidité et fonction" },
          ],
        },
        { type: "p", text: "La plupart des patients déclarent ressentir peu ou pas de gêne pendant l'intervention elle-même, et toute sensibilité après le traitement disparaît généralement en quelques jours." },
        { type: "h2", text: "Protéger votre sourire commence par une action précoce" },
        { type: "p", text: "Plus un problème nécessitant un traitement de canal est repéré tôt, plus le traitement a tendance à être simple et prévisible. Si vous présentez l'un des signes ci-dessus, n'attendez pas que la douleur devienne insupportable." },
        { type: "p", text: "Une dent vous inquiète? Prenez rendez-vous pour une consultation à Cedar Clinic et laissez notre équipe évaluer si un traitement de canal, ou un traitement plus simple, vous convient." },
      ],
    },
  },
  acneScars: {
    es: {
      "title": "Cicatrices del acné: opciones de tratamiento que realmente funcionan",
      "intro": "El acné ya resulta bastante frustrante mientras ocurre. Las cicatrices que deja son, a menudo, lo que más incomoda a las personas, mucho después de que los brotes hayan desaparecido. La buena noticia es que las cicatrices del acné tienen tratamiento, y la dermatología moderna ofrece varias opciones probadas según el tipo y la gravedad de la cicatriz.",
      "blocks": [
        {
          "type": "h2",
          "text": "Por qué el acné deja cicatrices"
        },
        {
          "type": "p",
          "text": "No todos los brotes dejan cicatriz, pero el acné más profundo o inflamado (quistes y nódulos) tiene mayor probabilidad de dañar la estructura de colágeno bajo la piel. Al cicatrizar, la piel puede producir colágeno en exceso (cicatrices elevadas) o en defecto (cicatrices hundidas). El tipo de cicatriz determina qué tratamiento funcionará mejor."
        },
        {
          "type": "h2",
          "text": "Tipos frecuentes de cicatrices de acné"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Cicatrices en picahielo",
              "text": "Hoyos estrechos y profundos que descienden en vertical en la piel. Están entre las más difíciles de tratar solo con productos tópicos."
            },
            {
              "lead": "Cicatrices en furgón",
              "text": "Depresiones más anchas, de forma cuadrada y bordes definidos. Frecuentes en mejillas y mandíbula."
            },
            {
              "lead": "Cicatrices onduladas",
              "text": "Depresiones amplias y superficiales que dan a la piel una textura ondulada. Se deben a bandas fibrosas que tiran de la piel desde abajo."
            },
            {
              "lead": "Cicatrices hipertróficas y queloides",
              "text": "Cicatrices elevadas causadas por un exceso de colágeno durante la cicatrización. Menos habituales que las hundidas, pero requieren un enfoque de tratamiento completamente distinto."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Tratamientos que realmente funcionan"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Microneedling",
              "text": "Agujas finas crean microlesiones controladas que estimulan la producción de colágeno. Eficaz para cicatrices onduladas y en furgón superficiales, con muy poca recuperación. Suele realizarse en varias sesiones separadas por semanas."
            },
            {
              "lead": "Peelings químicos",
              "text": "Los peelings medios y profundos eliminan las capas externas dañadas de la piel y favorecen la aparición de piel nueva. Funcionan bien en cicatrices leves o moderadas y en texturas irregulares."
            },
            {
              "lead": "Láser fraccionado",
              "text": "Los láseres fraccionados actúan sobre el tejido cicatricial y estimulan la remodelación profunda del colágeno. Es una de las opciones más eficaces para cicatrices en furgón y onduladas, aunque requiere un tiempo de recuperación."
            },
            {
              "lead": "Rellenos dérmicos",
              "text": "En cicatrices onduladas y en furgón, el relleno se inyecta bajo la depresión para elevarla al nivel de la piel circundante. Los resultados son inmediatos, aunque temporales."
            },
            {
              "lead": "Subcisión",
              "text": "Procedimiento menor en el que se emplea una aguja para liberar las bandas fibrosas que anclan las cicatrices onduladas al tejido profundo. Suele combinarse con relleno o microneedling para mejores resultados."
            },
            {
              "lead": "Infiltraciones de corticoides",
              "text": "En cicatrices hipertróficas o queloides elevadas, las inyecciones de corticoides ayudan a aplanar y ablandar el tejido a lo largo de varias sesiones."
            }
          ]
        },
        {
          "type": "link",
          "text": "Varios de estos tratamientos, como el microneedling, los peelings, los rellenos y los skin boosters, forman parte de nuestros ",
          "linkText": "servicios de dermatología",
          "to": "/dermatology",
          "after": " en Salmiya."
        },
        {
          "type": "h2",
          "text": "Qué esperar"
        },
        {
          "type": "p",
          "text": "La mayoría de los tratamientos para cicatrices de acné requieren más de una sesión, y los resultados se construyen de forma gradual en lugar de aparecer de un día para otro. El dermatólogo suele examinar las cicatrices en consulta para determinar de qué tipo se trata, ya que las cicatrices en picahielo, en furgón y onduladas responden a combinaciones de tratamiento diferentes. Combinar dos o tres enfoques (por ejemplo, microneedling con subcisión) suele dar mejores resultados que un método aislado."
        },
        {
          "type": "h2",
          "text": "Cuándo acudir al dermatólogo"
        },
        {
          "type": "p",
          "text": "Si los productos de venta libre no han supuesto una mejora visible después de unos meses, o si las cicatrices están afectando a tu confianza, merece la pena una valoración profesional. El tratamiento temprano, sobre todo en las cicatrices hipertróficas, responde mejor que el de cicatrices presentes desde hace años."
        },
        {
          "type": "link",
          "text": "¿Quieres hablar con un dermatólogo sobre tus opciones? Reserva una consulta con el ",
          "linkText": "equipo de dermatología",
          "to": "/dermatology",
          "after": " de Cedar Clinic y obtén un plan de tratamiento adaptado a tu tipo de cicatriz."
        }
      ]
    },
    ar: {
      "title": "ندبات حب الشباب: خيارات علاج فعّالة بالفعل",
      "intro": "حب الشباب مزعج بما يكفي أثناء حدوثه، لكن الندبات التي يتركها غالباً ما تكون الأمر الأكثر إزعاجاً، حتى بعد اختفاء الحبوب بوقت طويل. الخبر الجيد أن ندبات حب الشباب قابلة للعلاج، وتوفّر الأمراض الجلدية الحديثة عدة خيارات مثبتة بحسب نوع الندبة وشدتها.",
      "blocks": [
        {
          "type": "h2",
          "text": "لماذا يترك حب الشباب ندبات؟"
        },
        {
          "type": "p",
          "text": "ليست كل حبة تترك ندبة، لكن حب الشباب العميق أو الملتهب (الأكياس والعقيدات) أكثر احتمالاً لإتلاف بنية الكولاجين تحت الجلد. وأثناء الالتئام قد ينتج الجلد كولاجيناً زائداً (ندبات بارزة) أو غير كافٍ (ندبات غائرة). ونوع الندبة هو ما يحدد العلاج الأنسب."
        },
        {
          "type": "h2",
          "text": "أنواع ندبات حب الشباب الشائعة"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "ندبات وخز الإبرة",
              "text": "حفر ضيقة وعميقة تنزل عمودياً في الجلد، ومن أصعب الأنواع علاجاً بالمستحضرات الموضعية وحدها."
            },
            {
              "lead": "الندبات الصندوقية",
              "text": "انخفاضات أوسع ذات حواف واضحة، تشيع على الخدين وخط الفك."
            },
            {
              "lead": "الندبات المتموجة",
              "text": "انخفاضات واسعة وسطحية تمنح الجلد ملمساً متموجاً، وتنتج عن أشرطة ليفية تشدّ الجلد من الأسفل."
            },
            {
              "lead": "الندبات الضخامية والجدرة",
              "text": "ندبات بارزة ناتجة عن فرط الكولاجين أثناء الالتئام. أقل شيوعاً من الندبات الغائرة، لكنها تحتاج إلى أسلوب علاجي مختلف تماماً."
            }
          ]
        },
        {
          "type": "h2",
          "text": "علاجات فعّالة بالفعل"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "الوخز الدقيق (Microneedling)",
              "text": "إبر دقيقة تُحدث إصابات مجهرية محكومة تحفّز إنتاج الكولاجين. فعّال للندبات المتموجة والصندوقية السطحية مع فترة نقاهة قصيرة، ويُجرى عادة على عدة جلسات تفصل بينها أسابيع."
            },
            {
              "lead": "التقشير الكيميائي",
              "text": "يزيل التقشير المتوسط والعميق الطبقات الخارجية التالفة ويشجّع ظهور جلد أنضر. مناسب للندبات الخفيفة إلى المتوسطة وللملمس غير المنتظم."
            },
            {
              "lead": "الليزر التجزيئي",
              "text": "يستهدف النسيج المتندب ويحفّز إعادة بناء الكولاجين في العمق. من أكثر الخيارات فاعلية للندبات الصندوقية والمتموجة، لكنه يحتاج إلى بعض وقت التعافي."
            },
            {
              "lead": "الفيلر",
              "text": "في الندبات المتموجة والصندوقية يمكن حقن الفيلر أسفل الانخفاض لرفعه إلى مستوى الجلد المحيط. النتائج فورية لكنها مؤقتة."
            },
            {
              "lead": "التحرير تحت الجلد (Subcision)",
              "text": "إجراء بسيط تُستخدم فيه إبرة لتحرير الأشرطة الليفية التي تشدّ الندبات المتموجة إلى الأنسجة العميقة، ويُدمج غالباً مع الفيلر أو الوخز الدقيق لنتائج أفضل."
            },
            {
              "lead": "حقن الكورتيزون",
              "text": "في الندبات الضخامية أو الجدرة البارزة، تساعد حقن الكورتيكوستيرويد على تسطيح النسيج وتليينه عبر عدة جلسات."
            }
          ]
        },
        {
          "type": "link",
          "text": "عدد من هذه العلاجات، بما فيها الوخز الدقيق والتقشير والفيلر ومعزّزات البشرة، جزء من ",
          "linkText": "خدمات الجلدية",
          "to": "/dermatology",
          "after": " لدينا في السالمية."
        },
        {
          "type": "h2",
          "text": "ما الذي يمكن توقعه"
        },
        {
          "type": "p",
          "text": "تحتاج معظم علاجات ندبات حب الشباب إلى أكثر من جلسة، وتتحسّن النتائج تدريجياً لا بين ليلة وضحاها. ويفحص طبيب الجلدية الندبات شخصياً عادةً لتحديد نوعها، لأن ندبات وخز الإبرة والصندوقية والمتموجة تستجيب لتركيبات علاجية مختلفة. وغالباً ما يعطي الجمع بين أسلوبين أو ثلاثة (مثل الوخز الدقيق مع التحرير تحت الجلد) نتائج أفضل من الاعتماد على طريقة واحدة."
        },
        {
          "type": "h2",
          "text": "متى تزور طبيب الجلدية؟"
        },
        {
          "type": "p",
          "text": "إذا لم تُحدث المستحضرات المتاحة دون وصفة فرقاً واضحاً بعد بضعة أشهر، أو إذا كانت الندبات تؤثر في ثقتك بنفسك، فمن المفيد إجراء تقييم مختص. والعلاج المبكر، خصوصاً للندبات الضخامية، يستجيب أفضل من الندبات الموجودة منذ سنوات."
        },
        {
          "type": "link",
          "text": "هل ترغب في مناقشة خياراتك مع طبيب جلدية؟ احجز استشارة مع ",
          "linkText": "فريق الجلدية",
          "to": "/dermatology",
          "after": " في عيادة سيدر للحصول على خطة علاج مصممة لنوع ندباتك."
        }
      ]
    },
    fr: {
      "title": "Cicatrices d'acné : les traitements qui fonctionnent vraiment",
      "intro": "L'acné est déjà assez frustrante pendant qu'elle dure. Ce sont souvent les cicatrices qu'elle laisse qui gênent le plus, longtemps après la disparition des poussées. La bonne nouvelle, c'est que les cicatrices d'acné se traitent, et la dermatologie moderne propose plusieurs options éprouvées selon le type et la sévérité des cicatrices.",
      "blocks": [
        {
          "type": "h2",
          "text": "Pourquoi l'acné laisse-t-elle des cicatrices ?"
        },
        {
          "type": "p",
          "text": "Toutes les poussées ne laissent pas de cicatrices, mais l'acné profonde ou inflammatoire (kystes et nodules) risque davantage d'endommager la structure de collagène sous la peau. En cicatrisant, la peau peut produire trop de collagène (cicatrices en relief) ou pas assez (cicatrices creuses). Le type de cicatrice détermine le traitement le plus adapté."
        },
        {
          "type": "h2",
          "text": "Les types de cicatrices d'acné les plus courants"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Cicatrices en pic à glace",
              "text": "Petits puits étroits et profonds qui s'enfoncent verticalement dans la peau. Parmi les plus difficiles à traiter avec des produits topiques seuls."
            },
            {
              "lead": "Cicatrices en U (boxcar)",
              "text": "Dépressions plus larges, aux bords nets. Fréquentes sur les joues et la mâchoire."
            },
            {
              "lead": "Cicatrices ondulantes",
              "text": "Dépressions larges et peu profondes qui donnent à la peau un aspect vallonné. Elles sont dues à des brides fibreuses qui tirent la peau vers le bas."
            },
            {
              "lead": "Cicatrices hypertrophiques et chéloïdes",
              "text": "Cicatrices en relief dues à un excès de collagène pendant la cicatrisation. Moins fréquentes que les cicatrices creuses, elles nécessitent une approche totalement différente."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Les traitements réellement efficaces"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Microneedling",
              "text": "De fines aiguilles créent des micro-lésions contrôlées qui stimulent la production de collagène. Efficace pour les cicatrices ondulantes et les cicatrices en U superficielles, avec très peu d'éviction sociale. Réalisé en plusieurs séances espacées de quelques semaines."
            },
            {
              "lead": "Peelings chimiques",
              "text": "Les peelings moyens à profonds éliminent les couches superficielles abîmées et favorisent le renouvellement cutané. Ils conviennent bien aux cicatrices légères à modérées et aux textures irrégulières."
            },
            {
              "lead": "Laser fractionné",
              "text": "Le laser fractionné cible le tissu cicatriciel et stimule un remodelage profond du collagène. C'est l'une des options les plus efficaces pour les cicatrices en U et ondulantes, mais elle demande un temps de récupération."
            },
            {
              "lead": "Injections d'acide hyaluronique",
              "text": "Pour les cicatrices ondulantes et en U, le produit de comblement est injecté sous la dépression afin de la remettre au niveau de la peau. Résultats immédiats mais temporaires."
            },
            {
              "lead": "Subcision",
              "text": "Petite intervention au cours de laquelle une aiguille libère les brides fibreuses qui retiennent les cicatrices ondulantes en profondeur. Souvent associée à un comblement ou au microneedling pour de meilleurs résultats."
            },
            {
              "lead": "Injections de corticoïdes",
              "text": "Pour les cicatrices hypertrophiques ou chéloïdes en relief, les corticoïdes injectés aident à aplatir et assouplir le tissu au fil des séances."
            }
          ]
        },
        {
          "type": "link",
          "text": "Plusieurs de ces traitements, dont le microneedling, les peelings, les injections et les skin boosters, font partie de nos ",
          "linkText": "services de dermatologie",
          "to": "/dermatology",
          "after": " à Salmiya."
        },
        {
          "type": "h2",
          "text": "À quoi s'attendre"
        },
        {
          "type": "p",
          "text": "La plupart des traitements des cicatrices d'acné nécessitent plusieurs séances, et les résultats s'installent progressivement plutôt que du jour au lendemain. Le dermatologue examine généralement les cicatrices en consultation afin d'en déterminer le type, car les cicatrices en pic à glace, en U et ondulantes répondent à des combinaisons de traitements différentes. Associer deux ou trois approches (par exemple microneedling et subcision) donne souvent de meilleurs résultats qu'une méthode isolée."
        },
        {
          "type": "h2",
          "text": "Quand consulter un dermatologue"
        },
        {
          "type": "p",
          "text": "Si les produits en vente libre n'ont apporté aucune amélioration visible après quelques mois, ou si les cicatrices affectent votre confiance en vous, un avis professionnel est justifié. Un traitement précoce, en particulier pour les cicatrices hypertrophiques, répond mieux que des cicatrices présentes depuis des années."
        },
        {
          "type": "link",
          "text": "Envie d'en parler avec un dermatologue ? Réservez une consultation avec l'",
          "linkText": "équipe de dermatologie",
          "to": "/dermatology",
          "after": " de Cedar Clinic pour un plan de traitement adapté à votre type de cicatrices."
        }
      ]
    },
    en: {
      title: "Acne Scarring: Treatment Options That Actually Work",
      intro:
        "Acne is frustrating enough while it's happening. The scars it can leave behind are often what bothers people the most, long after the breakouts have cleared. The good news is that acne scarring is treatable, and modern dermatology offers several proven options depending on the type and severity of scarring.",
      blocks: [
        { type: "h2", text: "Why Acne Leaves Scars in the First Place" },
        { type: "p", text: "Not every breakout leads to scarring, but deeper or inflamed acne (cysts and nodules) is more likely to damage the collagen structure under the skin. As the skin heals, it can either overproduce collagen (leading to raised scars) or underproduce it (leading to indented scars). The type of scarring you have determines which treatment will work best." },
        { type: "h2", text: "Common Types of Acne Scars" },
        {
          type: "ul",
          items: [
            { lead: "Ice pick scars", text: "Narrow, deep pits that go straight down into the skin. Among the hardest to treat with topical products alone." },
            { lead: "Boxcar scars", text: "Wider, box-like depressions with defined edges. Common on the cheeks and jawline." },
            { lead: "Rolling scars", text: "Broad, shallow depressions that give the skin a wavy texture. Caused by fibrous bands pulling the skin down from underneath." },
            { lead: "Hypertrophic and keloid scars", text: "Raised scars caused by excess collagen during healing. Less common than the depressed types but require a different treatment approach entirely." },
          ],
        },
        { type: "h2", text: "Treatments That Actually Work" },
        {
          type: "ul",
          items: [
            { lead: "Microneedling", text: "Fine needles create controlled micro-injuries that stimulate collagen production. Effective for rolling and shallow boxcar scars, with minimal downtime. Usually done in a series of sessions spaced weeks apart." },
            { lead: "Chemical peels", text: "Medium to deep peels remove damaged outer layers of skin, encouraging fresher skin to surface. Works well for mild to moderate scarring and uneven texture." },
            { lead: "Laser resurfacing", text: "Fractional lasers target scarred tissue and stimulate deeper collagen remodeling. One of the more effective options for boxcar and rolling scars, though it requires some recovery time." },
            { lead: "Dermal fillers", text: "For rolling and boxcar scars, filler can be injected underneath the depression to lift it level with the surrounding skin. Results are temporary but immediate." },
            { lead: "Subcision", text: "A minor procedure where a needle is used to break up the fibrous bands tethering rolling scars to deeper tissue. Often combined with filler or microneedling for better results." },
            { lead: "Steroid injections", text: "For raised hypertrophic or keloid scars, corticosteroid injections help flatten and soften the tissue over a series of sessions." },
          ],
        },
        { type: "link", text: "Several of these treatments, including microneedling, peels, fillers and skin boosters, are part of our ", linkText: "dermatology services", to: "/dermatology", after: " in Salmiya." },
        { type: "h2", text: "What to Expect" },
        { type: "p", text: "Most acne scar treatments require more than one session, and results build gradually rather than appearing overnight. A dermatologist will typically examine the scarring in person to determine which type is present, since ice pick, boxcar, and rolling scars often respond to different combinations of treatment. Combining two or three approaches (for example, microneedling with subcision) tends to produce better results than relying on a single method." },
        { type: "h2", text: "When to See a Dermatologist" },
        { type: "p", text: "If over-the-counter products haven't made a visible difference after a few months, or if scarring is affecting your confidence, it's worth getting a professional assessment. Early treatment, particularly for hypertrophic scarring, tends to respond better than scars that have been present for years." },
        { type: "link", text: "Ready to talk to a dermatologist about your options? Book a consultation with Cedar Clinic's ", linkText: "dermatology team", to: "/dermatology", after: " to get a treatment plan built around your specific scarring type." },
      ],
    },
  },
  pcos: {
    es: {
      "title": "Entender el SOP: síntomas, diagnóstico y opciones de tratamiento",
      "intro": "El síndrome de ovario poliquístico (SOP) es una de las alteraciones hormonales más frecuentes en mujeres en edad reproductiva y, a la vez, una de las peor comprendidas. Muchas mujeres conviven con los síntomas durante años antes de recibir un diagnóstico preciso. Esto es lo que realmente es el SOP, cómo reconocerlo y cómo puede ser su tratamiento.",
      "blocks": [
        {
          "type": "h2",
          "text": "Qué es el SOP"
        },
        {
          "type": "p",
          "text": "El SOP es un trastorno hormonal que afecta al funcionamiento de los ovarios. Está relacionado con un desequilibrio de las hormonas reproductivas que puede interferir en la ovulación y provocar síntomas que van mucho más allá de las reglas irregulares. Pese al nombre, no todas las mujeres con SOP tienen quistes en los ovarios, ni todas las que tienen quistes ováricos padecen SOP. El nombre alude al aspecto de los ovarios en la ecografía en algunos casos, no a un requisito para el diagnóstico."
        },
        {
          "type": "h2",
          "text": "Síntomas frecuentes"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Reglas irregulares o ausentes",
              "text": "Uno de los signos más habituales, causado por una ovulación irregular o inexistente."
            },
            {
              "lead": "Exceso de andrógenos",
              "text": "Puede provocar acné, aumento del vello facial o corporal (hirsutismo) y pérdida de densidad capilar."
            },
            {
              "lead": "Aumento de peso",
              "text": "Sobre todo en la zona abdominal, y a menudo resistente a los cambios habituales de dieta y ejercicio."
            },
            {
              "lead": "Dificultad para quedarse embarazada",
              "text": "La ovulación irregular dificulta la concepción en muchas mujeres con SOP."
            },
            {
              "lead": "Cambios en la piel",
              "text": "Manchas oscuras y engrosadas (acantosis nigricans), habitualmente en el cuello o las axilas, pueden indicar resistencia a la insulina asociada al SOP."
            }
          ]
        },
        {
          "type": "p",
          "text": "Los síntomas varían mucho de una persona a otra. Algunas mujeres presentan casi todos, mientras que otras solo notan uno o dos signos sutiles."
        },
        {
          "type": "h2",
          "text": "Cómo se diagnostica el SOP"
        },
        {
          "type": "p",
          "text": "No existe una única prueba para el SOP. El diagnóstico suele basarse en una combinación de:"
        },
        {
          "type": "ul",
          "items": [
            {
              "text": "Revisión del historial menstrual y de los síntomas"
            },
            {
              "text": "Analíticas para valorar los niveles hormonales, incluidos los andrógenos, y descartar otras afecciones con síntomas similares (como los trastornos tiroideos)"
            },
            {
              "text": "Ecografía pélvica para examinar los ovarios"
            }
          ]
        },
        {
          "type": "p",
          "text": "La mayoría de los ginecólogos utilizan criterios establecidos que exigen al menos dos de tres marcadores: ovulación irregular, niveles elevados de andrógenos y ovarios poliquísticos en la ecografía."
        },
        {
          "type": "link",
          "text": "Las consultas y las ecografías forman parte de nuestros ",
          "linkText": "servicios de ginecología",
          "to": "/gynecology",
          "after": " en Salmiya."
        },
        {
          "type": "h2",
          "text": "Por qué a menudo pasa desapercibido"
        },
        {
          "type": "p",
          "text": "Los síntomas del SOP se solapan con los de otras afecciones, y a muchas mujeres se les dice que sus reglas irregulares son “solo estrés” o una variación normal. Como los síntomas pueden ser leves o aparecer poco a poco, es habitual que pasen años hasta llegar a un diagnóstico correcto, a veces solo cuando la fertilidad se convierte en una preocupación."
        },
        {
          "type": "h2",
          "text": "Opciones de tratamiento"
        },
        {
          "type": "p",
          "text": "El tratamiento del SOP se adapta a los síntomas y objetivos de cada mujer, sobre todo a si el embarazo es o no una prioridad en ese momento."
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Cambios en el estilo de vida",
              "text": "Incluso una pérdida de peso moderada puede mejorar la sensibilidad a la insulina y ayudar a regular los ciclos en algunas mujeres."
            },
            {
              "lead": "Anticonceptivos hormonales",
              "text": "Se usan con frecuencia para regular la regla, reducir síntomas ligados a los andrógenos como el acné y el exceso de vello, y disminuir el riesgo a largo plazo de engrosamiento del endometrio."
            },
            {
              "lead": "Metformina",
              "text": "Se prescribe habitualmente para mejorar la resistencia a la insulina, estrechamente ligada al SOP en muchas pacientes."
            },
            {
              "lead": "Tratamiento de fertilidad",
              "text": "En mujeres que buscan el embarazo, los fármacos que inducen la ovulación suelen ser el primer paso, con apoyo adicional si es necesario."
            },
            {
              "lead": "Manejo de síntomas concretos",
              "text": "El acné, el exceso de vello o la caída del cabello pueden tratarse en paralelo al plan hormonal general."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Cuándo acudir al ginecólogo"
        },
        {
          "type": "p",
          "text": "Si tus reglas son sistemáticamente irregulares, notas síntomas como acné inexplicable o exceso de vello, o llevas tiempo buscando el embarazo sin éxito, merece la pena una valoración. Un diagnóstico temprano facilita el control de los síntomas y reduce los riesgos a largo plazo del SOP no tratado, como la diabetes tipo 2 y los problemas cardiovasculares."
        },
        {
          "type": "link",
          "text": "¿Crees que puedes tener síntomas de SOP? Reserva una consulta con el ",
          "linkText": "equipo de ginecología",
          "to": "/gynecology",
          "after": " de Cedar Clinic para realizar las pruebas adecuadas y diseñar un plan acorde a tus objetivos."
        }
      ]
    },
    ar: {
      "title": "فهم متلازمة تكيّس المبايض: الأعراض والتشخيص وخيارات العلاج",
      "intro": "متلازمة تكيّس المبايض من أكثر الاضطرابات الهرمونية شيوعاً بين النساء في سن الإنجاب، وهي في الوقت نفسه من أكثرها سوء فهم. كثير من النساء يتعايشن مع الأعراض سنوات قبل الوصول إلى تشخيص دقيق. فيما يلي حقيقة هذه المتلازمة وكيفية التعرف عليها وما يمكن أن يبدو عليه العلاج.",
      "blocks": [
        {
          "type": "h2",
          "text": "ما هي متلازمة تكيّس المبايض؟"
        },
        {
          "type": "p",
          "text": "هي اضطراب هرموني يؤثر في عمل المبيضين، ويرتبط باختلال في الهرمونات التناسلية قد يعيق الإباضة ويؤدي إلى أعراض تتجاوز عدم انتظام الدورة الشهرية. ورغم الاسم، لا تعاني كل مصابة من أكياس على المبيضين، ولا تعني كل أكياس المبيض وجود المتلازمة؛ فالاسم يشير إلى مظهر المبيضين في السونار لدى بعض الحالات وليس شرطاً للتشخيص."
        },
        {
          "type": "h2",
          "text": "الأعراض الشائعة"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "دورة غير منتظمة أو غائبة",
              "text": "من أكثر العلامات شيوعاً، وسببها إباضة غير منتظمة أو غائبة."
            },
            {
              "lead": "ارتفاع هرمونات الذكورة",
              "text": "قد يسبب حب الشباب وزيادة شعر الوجه أو الجسم (الشعرانية) وخفة شعر فروة الرأس."
            },
            {
              "lead": "زيادة الوزن",
              "text": "خصوصاً حول البطن، وغالباً ما تقاوم تغييرات الحمية والرياضة المعتادة."
            },
            {
              "lead": "صعوبة في الحمل",
              "text": "عدم انتظام الإباضة يجعل الحمل أصعب لدى كثير من المصابات."
            },
            {
              "lead": "تغيرات جلدية",
              "text": "بقع داكنة وسميكة (الشواك الأسود) غالباً حول الرقبة أو تحت الإبطين، وقد تشير إلى مقاومة الإنسولين المرتبطة بالمتلازمة."
            }
          ]
        },
        {
          "type": "p",
          "text": "تختلف الأعراض كثيراً من امرأة إلى أخرى؛ فبعضهن يعانين معظمها، وأخريات يلاحظن علامة أو علامتين خفيفتين فقط."
        },
        {
          "type": "h2",
          "text": "كيف يتم التشخيص؟"
        },
        {
          "type": "p",
          "text": "لا يوجد فحص واحد لتشخيص المتلازمة، ويعتمد التشخيص عادة على مزيج مما يلي:"
        },
        {
          "type": "ul",
          "items": [
            {
              "text": "مراجعة تاريخ الدورة الشهرية والأعراض"
            },
            {
              "text": "تحاليل دم لقياس مستويات الهرمونات، بما فيها هرمونات الذكورة، ولاستبعاد حالات أخرى بأعراض مشابهة (مثل اضطرابات الغدة الدرقية)"
            },
            {
              "text": "سونار حوضي لفحص المبيضين"
            }
          ]
        },
        {
          "type": "p",
          "text": "يعتمد معظم أطباء النساء معايير معتمدة تتطلب وجود اثنتين على الأقل من ثلاث علامات: إباضة غير منتظمة، ارتفاع هرمونات الذكورة، ومبايض متعددة الأكياس في السونار."
        },
        {
          "type": "link",
          "text": "الاستشارات وتصوير السونار كلاهما جزء من ",
          "linkText": "خدمات النساء والولادة",
          "to": "/gynecology",
          "after": " لدينا في السالمية."
        },
        {
          "type": "h2",
          "text": "لماذا كثيراً ما تبقى دون تشخيص؟"
        },
        {
          "type": "p",
          "text": "تتداخل أعراض المتلازمة مع حالات أخرى عديدة، وكثير من النساء يُقال لهن إن عدم انتظام الدورة “مجرد توتر” أو اختلاف طبيعي. ولأن الأعراض قد تكون خفيفة أو تتطور تدريجياً، من الشائع أن تمرّ سنوات قبل التشخيص الصحيح، وأحياناً لا يحدث ذلك إلا عندما تصبح الخصوبة مصدر قلق."
        },
        {
          "type": "h2",
          "text": "خيارات العلاج"
        },
        {
          "type": "p",
          "text": "يُصمّم العلاج بحسب أعراض كل امرأة وأهدافها، وخصوصاً ما إذا كان الحمل أولوية حالياً أم لا."
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "تعديل نمط الحياة",
              "text": "حتى فقدان وزن بسيط قد يحسّن حساسية الإنسولين ويساعد على انتظام الدورة لدى بعض النساء."
            },
            {
              "lead": "موانع الحمل الهرمونية",
              "text": "تُستخدم غالباً لتنظيم الدورة وتقليل الأعراض المرتبطة بهرمونات الذكورة مثل حب الشباب وزيادة الشعر، وتقليل خطر تراكم بطانة الرحم على المدى الطويل."
            },
            {
              "lead": "الميتفورمين",
              "text": "يُوصف عادة لتحسين مقاومة الإنسولين المرتبطة ارتباطاً وثيقاً بالمتلازمة لدى كثير من المريضات."
            },
            {
              "lead": "علاج الخصوبة",
              "text": "لمن يخططن للحمل، تكون أدوية تحفيز الإباضة الخطوة الأولى غالباً، مع دعم إضافي عند الحاجة."
            },
            {
              "lead": "علاج الأعراض الفردية",
              "text": "يمكن معالجة حب الشباب أو زيادة الشعر أو تساقطه جنباً إلى جنب مع الخطة الهرمونية الشاملة."
            }
          ]
        },
        {
          "type": "h2",
          "text": "متى تزورين طبيبة النساء؟"
        },
        {
          "type": "p",
          "text": "إذا كانت دورتك غير منتظمة باستمرار، أو لاحظتِ أعراضاً مثل حب شباب غير مبرر أو زيادة في الشعر، أو كنتِ تحاولين الحمل دون نجاح، فمن المفيد إجراء تقييم. فالتشخيص المبكر يسهّل السيطرة على الأعراض ويقلل المخاطر بعيدة المدى للمتلازمة غير المعالجة، ومنها السكري من النوع الثاني ومشكلات القلب والأوعية."
        },
        {
          "type": "link",
          "text": "هل تعتقدين أن لديك أعراض تكيّس المبايض؟ احجزي استشارة مع ",
          "linkText": "فريق النساء والولادة",
          "to": "/gynecology",
          "after": " في عيادة سيدر لإجراء الفحوصات المناسبة ووضع خطة علاج تناسب أهدافك."
        }
      ]
    },
    fr: {
      "title": "Comprendre le SOPK : symptômes, diagnostic et traitements",
      "intro": "Le syndrome des ovaires polykystiques (SOPK) est l'un des troubles hormonaux les plus fréquents chez les femmes en âge de procréer, et pourtant l'un des plus mal compris. Beaucoup de femmes vivent avec les symptômes pendant des années avant d'obtenir un diagnostic précis. Voici ce qu'est réellement le SOPK, comment le reconnaître et à quoi peut ressembler sa prise en charge.",
      "blocks": [
        {
          "type": "h2",
          "text": "Qu'est-ce que le SOPK ?"
        },
        {
          "type": "p",
          "text": "Le SOPK est un trouble hormonal qui affecte le fonctionnement des ovaires. Il est lié à un déséquilibre des hormones reproductives, qui peut perturber l'ovulation et entraîner des symptômes bien au-delà des règles irrégulières. Malgré son nom, toutes les femmes atteintes de SOPK n'ont pas de kystes ovariens, et toutes celles qui ont des kystes ne souffrent pas de SOPK. Le nom fait référence à l'aspect des ovaires à l'échographie dans certains cas, et non à une condition indispensable au diagnostic."
        },
        {
          "type": "h2",
          "text": "Symptômes courants"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Règles irrégulières ou absentes",
              "text": "L'un des signes les plus fréquents, dû à une ovulation irrégulière ou absente."
            },
            {
              "lead": "Excès d'androgènes",
              "text": "Peut provoquer de l'acné, une pilosité excessive du visage ou du corps (hirsutisme) et un affinement des cheveux."
            },
            {
              "lead": "Prise de poids",
              "text": "Surtout au niveau abdominal, et souvent résistante aux changements habituels d'alimentation et d'activité physique."
            },
            {
              "lead": "Difficultés à concevoir",
              "text": "L'ovulation irrégulière rend la conception plus difficile pour de nombreuses femmes atteintes de SOPK."
            },
            {
              "lead": "Modifications cutanées",
              "text": "Des plaques de peau foncées et épaissies (acanthosis nigricans), souvent au niveau du cou ou des aisselles, peuvent signaler une insulinorésistance liée au SOPK."
            }
          ]
        },
        {
          "type": "p",
          "text": "Les symptômes varient beaucoup d'une personne à l'autre. Certaines femmes les présentent presque tous, d'autres ne remarquent qu'un ou deux signes discrets."
        },
        {
          "type": "h2",
          "text": "Comment le SOPK est-il diagnostiqué ?"
        },
        {
          "type": "p",
          "text": "Il n'existe pas de test unique pour le SOPK. Le diagnostic repose généralement sur une combinaison :"
        },
        {
          "type": "ul",
          "items": [
            {
              "text": "d'un bilan des antécédents menstruels et des symptômes"
            },
            {
              "text": "d'analyses sanguines évaluant les niveaux hormonaux, dont les androgènes, et écartant d'autres pathologies aux symptômes proches (comme les troubles thyroïdiens)"
            },
            {
              "text": "d'une échographie pelvienne pour examiner les ovaires"
            }
          ]
        },
        {
          "type": "p",
          "text": "La plupart des gynécologues s'appuient sur des critères établis exigeant au moins deux marqueurs sur trois : ovulation irrégulière, taux d'androgènes élevé et ovaires polykystiques à l'échographie."
        },
        {
          "type": "link",
          "text": "Les consultations et l'imagerie échographique font partie de nos ",
          "linkText": "services de gynécologie",
          "to": "/gynecology",
          "after": " à Salmiya."
        },
        {
          "type": "h2",
          "text": "Pourquoi il passe souvent inaperçu"
        },
        {
          "type": "p",
          "text": "Les symptômes du SOPK recoupent ceux de plusieurs autres affections, et beaucoup de femmes s'entendent dire que leurs règles irrégulières sont « juste du stress » ou une variation normale. Comme les symptômes peuvent être discrets ou apparaître progressivement, il n'est pas rare que des années passent avant un diagnostic correct, parfois seulement lorsque la fertilité devient une préoccupation."
        },
        {
          "type": "h2",
          "text": "Les options de traitement"
        },
        {
          "type": "p",
          "text": "La prise en charge du SOPK est adaptée aux symptômes et aux objectifs de chaque femme, en particulier selon qu'une grossesse est ou non un projet actuel."
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Adaptations du mode de vie",
              "text": "Même une perte de poids modérée peut améliorer la sensibilité à l'insuline et aider à régulariser les cycles chez certaines femmes."
            },
            {
              "lead": "Contraception hormonale",
              "text": "Souvent utilisée pour régulariser les règles, réduire les symptômes liés aux androgènes comme l'acné et l'hyperpilosité, et limiter le risque à long terme d'épaississement de la muqueuse utérine."
            },
            {
              "lead": "Metformine",
              "text": "Fréquemment prescrite pour améliorer l'insulinorésistance, étroitement liée au SOPK chez de nombreuses patientes."
            },
            {
              "lead": "Traitement de la fertilité",
              "text": "Pour les femmes souhaitant concevoir, les médicaments inducteurs d'ovulation constituent souvent la première étape, avec un accompagnement supplémentaire si nécessaire."
            },
            {
              "lead": "Prise en charge des symptômes individuels",
              "text": "L'acné, l'hyperpilosité ou la chute de cheveux peuvent être traités en parallèle du plan hormonal global."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Quand consulter un gynécologue"
        },
        {
          "type": "p",
          "text": "Si vos règles sont régulièrement irrégulières, si vous constatez des symptômes comme une acné inexpliquée ou une pilosité excessive, ou si vous essayez de concevoir sans succès, une évaluation s'impose. Un diagnostic précoce facilite la gestion des symptômes et réduit les risques à long terme d'un SOPK non traité, notamment le diabète de type 2 et les problèmes cardiovasculaires."
        },
        {
          "type": "link",
          "text": "Vous pensez présenter des symptômes de SOPK ? Réservez une consultation avec l'",
          "linkText": "équipe de gynécologie",
          "to": "/gynecology",
          "after": " de Cedar Clinic pour un bilan complet et un plan de traitement adapté à vos objectifs."
        }
      ]
    },
    en: {
      title: "Understanding PCOS: Symptoms, Diagnosis, and Treatment Options",
      intro:
        "Polycystic Ovary Syndrome (PCOS) is one of the most common hormonal conditions affecting women of reproductive age, yet it's also one of the most misunderstood. Many women live with symptoms for years before getting an accurate diagnosis. Here's what PCOS actually is, how to recognize it, and what treatment can look like.",
      blocks: [
        { type: "h2", text: "What Is PCOS" },
        { type: "p", text: "PCOS is a hormonal disorder that affects how the ovaries function. It's linked to an imbalance in reproductive hormones, which can interfere with ovulation and lead to a range of symptoms beyond just irregular periods. Despite the name, not everyone with PCOS actually has cysts on their ovaries, and not everyone with ovarian cysts has PCOS. The name refers to the appearance of the ovaries on ultrasound in some cases, not a defining requirement for diagnosis." },
        { type: "h2", text: "Common Symptoms" },
        {
          type: "ul",
          items: [
            { lead: "Irregular or missed periods", text: "One of the most common signs, caused by inconsistent or absent ovulation." },
            { lead: "Excess androgen levels", text: "Can lead to acne, excess facial or body hair (hirsutism), and thinning hair on the scalp." },
            { lead: "Weight gain", text: "Particularly around the abdomen, and often resistant to typical diet and exercise changes." },
            { lead: "Difficulty getting pregnant", text: "Irregular ovulation makes conceiving more difficult for many women with PCOS." },
            { lead: "Skin changes", text: "Dark, thickened patches of skin (acanthosis nigricans), often around the neck or underarms, can signal insulin resistance related to PCOS." },
          ],
        },
        { type: "p", text: "Symptoms vary significantly from person to person. Some women experience nearly all of them, while others notice only one or two subtle signs." },
        { type: "h2", text: "How PCOS Is Diagnosed" },
        { type: "p", text: "There's no single test for PCOS. Diagnosis is typically based on a combination of:" },
        {
          type: "ul",
          items: [
            { text: "A review of menstrual history and symptoms" },
            { text: "Blood tests to check hormone levels, including androgens, and to rule out other conditions with similar symptoms (such as thyroid disorders)" },
            { text: "A pelvic ultrasound to examine the ovaries" },
          ],
        },
        { type: "p", text: "Most gynecologists use a set of established criteria requiring at least two of three markers: irregular ovulation, elevated androgen levels, and polycystic ovaries on ultrasound." },
        { type: "link", text: "Consultations and sonar imaging are both part of our ", linkText: "gynecology services", to: "/gynecology", after: " in Salmiya." },
        { type: "h2", text: "Why It Often Goes Undiagnosed" },
        { type: "p", text: "PCOS symptoms overlap with several other conditions, and many women are told their irregular periods are \"just stress\" or normal variation. Because symptoms can be mild or develop gradually, it's common for years to pass before a proper diagnosis is made, sometimes only after fertility becomes a concern." },
        { type: "h2", text: "Treatment Options" },
        { type: "p", text: "Treatment for PCOS is tailored to each woman's symptoms and goals, particularly whether or not pregnancy is currently a priority." },
        {
          type: "ul",
          items: [
            { lead: "Lifestyle adjustments", text: "Even modest weight loss can improve insulin sensitivity and help regulate cycles for some women." },
            { lead: "Hormonal birth control", text: "Often used to regulate periods, reduce androgen-related symptoms like acne and excess hair growth, and lower long-term risk of uterine lining buildup." },
            { lead: "Metformin", text: "Commonly prescribed to improve insulin resistance, which is closely linked to PCOS in many patients." },
            { lead: "Fertility treatment", text: "For women trying to conceive, medications that induce ovulation are often the first step, with additional fertility support available if needed." },
            { lead: "Managing individual symptoms", text: "Treatments for acne, excess hair growth, or hair thinning can be addressed alongside the broader hormonal treatment plan." },
          ],
        },
        { type: "h2", text: "When to See a Gynecologist" },
        { type: "p", text: "If your periods are consistently irregular, you're noticing symptoms like unexplained acne or excess hair growth, or you've been trying to conceive without success, it's worth getting evaluated. Early diagnosis makes it easier to manage symptoms and reduce long-term risks associated with untreated PCOS, including type 2 diabetes and cardiovascular issues." },
        { type: "link", text: "Think you may have symptoms of PCOS? Book a consultation with Cedar Clinic's ", linkText: "gynecology team", to: "/gynecology", after: " for proper testing and a treatment plan suited to your goals." },
      ],
    },
  },
  cholesterol: {
    es: {
      "title": "Colesterol alto: qué significan realmente tus cifras",
      "intro": "El colesterol alto es uno de los hallazgos más frecuentes en una analítica de rutina y una de las alteraciones más fáciles de ignorar, porque por sí sola no produce síntomas. Si no se controla durante años, aumenta silenciosamente el riesgo de infarto e ictus. Esto es lo que significan realmente las cifras de tu informe de laboratorio y qué hacer con ellas.",
      "blocks": [
        {
          "type": "h2",
          "text": "Qué es realmente el colesterol"
        },
        {
          "type": "p",
          "text": "El colesterol es una sustancia grasa que el cuerpo necesita para formar células y producir hormonas. El hígado fabrica la mayor parte del que utilizamos y el resto procede de los alimentos. Viaja por la sangre unido a proteínas, formando las llamadas lipoproteínas. Las dos que más importan en una analítica son el LDL y el HDL."
        },
        {
          "type": "h2",
          "text": "Cómo interpretar tus resultados"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "LDL (lipoproteína de baja densidad)",
              "text": "Conocido como colesterol “malo”. Sus niveles altos contribuyen a la acumulación de placa en las arterias, que reduce el flujo sanguíneo con el tiempo y eleva el riesgo de infarto e ictus."
            },
            {
              "lead": "HDL (lipoproteína de alta densidad)",
              "text": "El colesterol “bueno”. Ayuda a transportar el colesterol sobrante de vuelta al hígado para su eliminación. Niveles más altos suelen ser protectores."
            },
            {
              "lead": "Triglicéridos",
              "text": "Otro tipo de grasa en sangre. Los triglicéridos altos, sobre todo junto a un LDL alto o un HDL bajo, aumentan aún más el riesgo cardiovascular."
            },
            {
              "lead": "Colesterol total",
              "text": "Una medida combinada del LDL, el HDL y una parte de los triglicéridos. Es útil como cifra general de cribado, pero el LDL y el HDL por separado cuentan una historia más completa."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Qué eleva el colesterol"
        },
        {
          "type": "ul",
          "items": [
            {
              "text": "Una dieta rica en grasas saturadas y trans"
            },
            {
              "text": "La falta de actividad física"
            },
            {
              "text": "El tabaco, que reduce el HDL y daña la pared de los vasos sanguíneos"
            },
            {
              "text": "El sobrepeso, especialmente en la zona abdominal"
            },
            {
              "text": "La genética, que puede causar colesterol alto incluso con un estilo de vida saludable (hipercolesterolemia familiar)"
            },
            {
              "text": "Ciertas enfermedades, como la diabetes y el hipotiroidismo"
            }
          ]
        },
        {
          "type": "h2",
          "text": "Por qué suele pasar desapercibido"
        },
        {
          "type": "p",
          "text": "El colesterol alto no provoca dolor, cansancio ni ningún síntoma perceptible en la mayoría de las personas. La única forma de conocer tus niveles es un análisis de sangre, por eso las analíticas periódicas importan aunque te encuentres perfectamente. Cuando aparecen los síntomas de enfermedad cardíaca, la placa suele llevar años formándose."
        },
        {
          "type": "link",
          "text": "El control del colesterol, la monitorización de la tensión arterial y el seguimiento de la diabetes forman parte de nuestros ",
          "linkText": "servicios de medicina interna",
          "to": "/internal-medicine",
          "after": " en Salmiya."
        },
        {
          "type": "h2",
          "text": "Cómo se trata"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Cambios en la alimentación",
              "text": "Reducir las grasas saturadas, aumentar la fibra e incorporar más grasas insaturadas (como las del pescado, los frutos secos y el aceite de oliva) puede mejorar de forma significativa los niveles de colesterol."
            },
            {
              "lead": "Ejercicio",
              "text": "La actividad física regular eleva el HDL y ayuda a bajar los triglicéridos, incluso sin una pérdida de peso importante."
            },
            {
              "lead": "Control del peso",
              "text": "Perder incluso una cantidad moderada de peso puede mejorar el perfil lipídico general."
            },
            {
              "lead": "Medicación",
              "text": "Las estatinas son el tratamiento más prescrito para el LDL alto, sobre todo en pacientes con otros factores de riesgo como diabetes, hipertensión o antecedentes familiares de enfermedad cardíaca. Pueden utilizarse otros fármacos según el patrón lipídico concreto."
            },
            {
              "lead": "Tratar las enfermedades de base",
              "text": "Controlar problemas asociados como la diabetes o la disfunción tiroidea suele mejorar el colesterol como beneficio añadido."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Cuándo hacerse la prueba"
        },
        {
          "type": "p",
          "text": "Las guías recomiendan en general un perfil lipídico de referencia al inicio de la edad adulta, con repeticiones cada cuatro a seis años en adultos de riesgo medio, y con mayor frecuencia en quienes presentan factores de riesgo como antecedentes familiares de enfermedad cardíaca, diabetes o colesterol alto ya conocido. Si hace años de tu última revisión, es buen momento para hacerte el análisis."
        },
        {
          "type": "link",
          "text": "¿No sabes cómo está tu colesterol? Reserva una consulta con el ",
          "linkText": "equipo de medicina interna",
          "to": "/internal-medicine",
          "after": " de Cedar Clinic para un perfil lipídico completo y un plan basado en tus cifras reales."
        }
      ]
    },
    ar: {
      "title": "فهم ارتفاع الكوليسترول: ماذا تعني أرقام تحاليلك فعلياً",
      "intro": "ارتفاع الكوليسترول من أكثر النتائج شيوعاً في تحاليل الدم الروتينية، ومن أسهل الحالات تجاهلاً لأنه لا يسبب أعراضاً بحد ذاته. وإذا بقي دون علاج لسنوات، فإنه يرفع بصمت خطر النوبة القلبية والسكتة الدماغية. فيما يلي ما تعنيه أرقام تقريرك المخبري فعلياً وما ينبغي فعله حيالها.",
      "blocks": [
        {
          "type": "h2",
          "text": "ما هو الكوليسترول؟"
        },
        {
          "type": "p",
          "text": "الكوليسترول مادة شبيهة بالدهون يحتاجها الجسم لبناء الخلايا وإنتاج الهرمونات. ينتج الكبد معظم ما يستخدمه الجسم، ويأتي الباقي من الطعام. وينتقل في الدم مرتبطاً ببروتينات مكوّناً ما يُعرف بالبروتينات الدهنية، وأهمها في التحاليل نوعان: LDL وHDL."
        },
        {
          "type": "h2",
          "text": "قراءة نتائج تحاليلك"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "LDL (البروتين الدهني منخفض الكثافة)",
              "text": "يُسمى غالباً الكوليسترول “الضار”. ارتفاعه يسهم في تراكم اللويحات داخل الشرايين، ما يضيّق تدفق الدم مع الوقت ويرفع خطر النوبة القلبية والسكتة الدماغية."
            },
            {
              "lead": "HDL (البروتين الدهني عالي الكثافة)",
              "text": "يُعرف بالكوليسترول “النافع”، ويساعد على نقل الكوليسترول الزائد إلى الكبد للتخلص منه. وارتفاع مستوياته وقائي عموماً."
            },
            {
              "lead": "الدهون الثلاثية",
              "text": "نوع آخر من الدهون في الدم. ارتفاعها، خصوصاً مع ارتفاع الـLDL أو انخفاض الـHDL، يزيد خطر أمراض القلب والأوعية أكثر."
            },
            {
              "lead": "الكوليسترول الكلي",
              "text": "قياس مجمّع للـLDL والـHDL وجزء من الدهون الثلاثية. مفيد كرقم فحص عام، لكن قراءة الـLDL والـHDL كل على حدة تعطي صورة أوضح."
            }
          ]
        },
        {
          "type": "h2",
          "text": "ما الذي يرفع الكوليسترول؟"
        },
        {
          "type": "ul",
          "items": [
            {
              "text": "نظام غذائي غني بالدهون المشبعة والمتحولة"
            },
            {
              "text": "قلة النشاط البدني"
            },
            {
              "text": "التدخين، الذي يخفض الـHDL ويضر بجدران الأوعية الدموية"
            },
            {
              "text": "زيادة الوزن، خصوصاً حول البطن"
            },
            {
              "text": "العوامل الوراثية، التي قد تسبب ارتفاع الكوليسترول حتى مع نمط حياة صحي (فرط كوليسترول الدم العائلي)"
            },
            {
              "text": "بعض الحالات المرضية، ومنها السكري وقصور الغدة الدرقية"
            }
          ]
        },
        {
          "type": "h2",
          "text": "لماذا يمرّ دون ملاحظة غالباً؟"
        },
        {
          "type": "p",
          "text": "لا يسبب ارتفاع الكوليسترول ألماً أو إرهاقاً أو أي عرض ملحوظ لدى معظم الناس، والطريقة الوحيدة لمعرفة مستوياتك هي تحليل الدم، ولهذا تبقى التحاليل الدورية مهمة حتى وأنت بصحة جيدة تماماً. وعندما تظهر أعراض أمراض القلب، تكون اللويحات قد تراكمت غالباً منذ سنوات."
        },
        {
          "type": "link",
          "text": "فحص الكوليسترول ومتابعة ضغط الدم ورعاية مرضى السكري كلها جزء من ",
          "linkText": "خدمات الطب الباطني",
          "to": "/internal-medicine",
          "after": " لدينا في السالمية."
        },
        {
          "type": "h2",
          "text": "كيف يُعالَج؟"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "تعديل النظام الغذائي",
              "text": "تقليل الدهون المشبعة وزيادة الألياف وإدخال المزيد من الدهون غير المشبعة (كتلك الموجودة في الأسماك والمكسرات وزيت الزيتون) يمكن أن يحسّن مستويات الكوليسترول بشكل ملموس."
            },
            {
              "lead": "ممارسة الرياضة",
              "text": "النشاط البدني المنتظم يرفع الـHDL ويساعد على خفض الدهون الثلاثية، حتى دون فقدان وزن كبير."
            },
            {
              "lead": "إدارة الوزن",
              "text": "حتى فقدان قدر بسيط من الوزن قد يحسّن مستويات الدهون عموماً."
            },
            {
              "lead": "الأدوية",
              "text": "الستاتينات هي العلاج الأكثر وصفاً لارتفاع الـLDL، خصوصاً لدى المرضى ذوي عوامل الخطر الإضافية مثل السكري أو ارتفاع ضغط الدم أو التاريخ العائلي لأمراض القلب. وقد تُستخدم أدوية أخرى بحسب نمط الدهون لدى كل مريض."
            },
            {
              "lead": "علاج الحالات المصاحبة",
              "text": "معالجة مشكلات مثل السكري أو خلل الغدة الدرقية غالباً ما تحسّن الكوليسترول كفائدة إضافية."
            }
          ]
        },
        {
          "type": "h2",
          "text": "متى تُجري الفحص؟"
        },
        {
          "type": "p",
          "text": "توصي الإرشادات عموماً بإجراء تحليل دهون أساسي في بداية مرحلة البلوغ، مع إعادته كل أربع إلى ست سنوات للبالغين متوسطي الخطورة، وبوتيرة أعلى لمن لديهم عوامل خطر مثل التاريخ العائلي لأمراض القلب أو السكري أو ارتفاع الكوليسترول المعروف. وإذا مرّت سنوات على آخر فحص لك، فهذا وقت مناسب لإجرائه."
        },
        {
          "type": "link",
          "text": "لست متأكداً من مستوى الكوليسترول لديك؟ احجز استشارة مع ",
          "linkText": "فريق الطب الباطني",
          "to": "/internal-medicine",
          "after": " في عيادة سيدر لإجراء تحليل دهون كامل ووضع خطة مبنية على أرقامك الفعلية."
        }
      ]
    },
    fr: {
      "title": "Cholestérol élevé : ce que vos chiffres signifient vraiment",
      "intro": "Le cholestérol élevé est l'un des résultats les plus fréquents d'un bilan sanguin de routine, et l'une des situations les plus faciles à ignorer puisqu'elle ne provoque aucun symptôme en soi. Non pris en charge pendant des années, il augmente silencieusement le risque d'infarctus et d'AVC. Voici ce que signifient réellement les chiffres de votre bilan et comment agir.",
      "blocks": [
        {
          "type": "h2",
          "text": "Qu'est-ce que le cholestérol ?"
        },
        {
          "type": "p",
          "text": "Le cholestérol est une substance grasse dont l'organisme a besoin pour fabriquer les cellules et produire des hormones. Le foie en produit la majeure partie, le reste provient de l'alimentation. Il circule dans le sang fixé à des protéines, formant ce qu'on appelle des lipoprotéines. Les deux qui comptent le plus sur un bilan sont le LDL et le HDL."
        },
        {
          "type": "h2",
          "text": "Décrypter vos résultats"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "LDL (lipoprotéine de basse densité)",
              "text": "Souvent appelé « mauvais » cholestérol. Des taux élevés favorisent la formation de plaques dans les artères, qui réduisent le flux sanguin avec le temps et augmentent le risque d'infarctus et d'AVC."
            },
            {
              "lead": "HDL (lipoprotéine de haute densité)",
              "text": "Le « bon » cholestérol. Il aide à ramener l'excès de cholestérol vers le foie pour élimination. Des taux élevés sont généralement protecteurs."
            },
            {
              "lead": "Triglycérides",
              "text": "Un autre type de graisse sanguine. Des triglycérides élevés, surtout associés à un LDL élevé ou un HDL bas, augmentent encore le risque cardiovasculaire."
            },
            {
              "lead": "Cholestérol total",
              "text": "Une mesure combinée du LDL, du HDL et d'une partie des triglycérides. Utile comme chiffre de dépistage général, mais le LDL et le HDL pris séparément sont plus parlants."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Ce qui fait monter le cholestérol"
        },
        {
          "type": "ul",
          "items": [
            {
              "text": "Une alimentation riche en graisses saturées et en acides gras trans"
            },
            {
              "text": "Le manque d'activité physique"
            },
            {
              "text": "Le tabac, qui abaisse le HDL et abîme la paroi des vaisseaux"
            },
            {
              "text": "Le surpoids, en particulier abdominal"
            },
            {
              "text": "La génétique, qui peut provoquer un cholestérol élevé malgré une hygiène de vie saine (hypercholestérolémie familiale)"
            },
            {
              "text": "Certaines pathologies, dont le diabète et l'hypothyroïdie"
            }
          ]
        },
        {
          "type": "h2",
          "text": "Pourquoi il passe souvent inaperçu"
        },
        {
          "type": "p",
          "text": "Le cholestérol élevé ne provoque ni douleur, ni fatigue, ni aucun symptôme perceptible chez la plupart des gens. Le seul moyen de connaître vos taux est une prise de sang, d'où l'importance des bilans réguliers même lorsque tout va bien. Lorsque les symptômes cardiaques apparaissent, les plaques se sont souvent formées depuis des années."
        },
        {
          "type": "link",
          "text": "Le dépistage du cholestérol, le suivi de la tension artérielle et la prise en charge du diabète font partie de nos ",
          "linkText": "services de médecine interne",
          "to": "/internal-medicine",
          "after": " à Salmiya."
        },
        {
          "type": "h2",
          "text": "Comment le traiter"
        },
        {
          "type": "ul",
          "items": [
            {
              "lead": "Adaptation de l'alimentation",
              "text": "Réduire les graisses saturées, augmenter les fibres et privilégier les graisses insaturées (poisson, fruits à coque, huile d'olive) peut améliorer nettement les taux de cholestérol."
            },
            {
              "lead": "Activité physique",
              "text": "Une activité régulière augmente le HDL et aide à faire baisser les triglycérides, même sans perte de poids importante."
            },
            {
              "lead": "Gestion du poids",
              "text": "Perdre même quelques kilos peut améliorer l'ensemble du bilan lipidique."
            },
            {
              "lead": "Médicaments",
              "text": "Les statines sont le traitement le plus prescrit en cas de LDL élevé, en particulier chez les patients présentant d'autres facteurs de risque comme le diabète, l'hypertension ou des antécédents familiaux cardiaques. D'autres médicaments peuvent être utilisés selon le profil lipidique."
            },
            {
              "lead": "Traiter les pathologies sous-jacentes",
              "text": "Prendre en charge un diabète ou un trouble thyroïdien améliore souvent le cholestérol par ricochet."
            }
          ]
        },
        {
          "type": "h2",
          "text": "Quand se faire dépister"
        },
        {
          "type": "p",
          "text": "Les recommandations préconisent généralement un bilan lipidique de référence au début de l'âge adulte, puis un contrôle tous les quatre à six ans pour les adultes à risque moyen, et plus fréquemment en présence de facteurs de risque tels qu'un antécédent familial de maladie cardiaque, un diabète ou un cholestérol déjà élevé. Si votre dernier contrôle remonte à quelques années, c'est le bon moment pour le refaire."
        },
        {
          "type": "link",
          "text": "Vous ne savez pas où en est votre cholestérol ? Réservez une consultation avec l'",
          "linkText": "équipe de médecine interne",
          "to": "/internal-medicine",
          "after": " de Cedar Clinic pour un bilan lipidique complet et un plan fondé sur vos chiffres réels."
        }
      ]
    },
    en: {
      title: "Understanding High Cholesterol: What Your Numbers Actually Mean",
      intro:
        "High cholesterol is one of the most common findings on routine blood work, and one of the easiest conditions to ignore because it causes no symptoms on its own. Left unmanaged over years, it quietly raises the risk of heart attack and stroke. Here's what the numbers on your lab report actually mean and what to do about them.",
      blocks: [
        { type: "h2", text: "What Cholesterol Actually Is" },
        { type: "p", text: "Cholesterol is a fat-like substance the body needs to build cells and produce hormones. The liver makes most of what the body uses, and the rest comes from food. Cholesterol travels through the blood attached to proteins, forming what's known as lipoproteins. The two that matter most on a lab report are LDL and HDL." },
        { type: "h2", text: "Breaking Down Your Lab Results" },
        {
          type: "ul",
          items: [
            { lead: "LDL (low-density lipoprotein)", text: "Often called \u201Cbad\u201D cholesterol. High levels contribute to plaque buildup in the arteries, which narrows blood flow over time and raises the risk of heart attack and stroke." },
            { lead: "HDL (high-density lipoprotein)", text: "Known as \u201Cgood\u201D cholesterol. It helps carry excess cholesterol back to the liver for removal. Higher HDL levels are generally protective." },
            { lead: "Triglycerides", text: "A different type of fat in the blood. High triglycerides, especially combined with high LDL or low HDL, further increase cardiovascular risk." },
            { lead: "Total cholesterol", text: "A combined measure of LDL, HDL, and a portion of triglycerides. Useful as a general screening number, but LDL and HDL individually tell a more complete story." },
          ],
        },
        { type: "h2", text: "What Raises Cholesterol" },
        {
          type: "ul",
          items: [
            { text: "Diet high in saturated and trans fats" },
            { text: "Lack of physical activity" },
            { text: "Smoking, which lowers HDL and damages blood vessel walls" },
            { text: "Being overweight, particularly around the abdomen" },
            { text: "Genetics, which can cause high cholesterol even with a healthy lifestyle (familial hypercholesterolemia)" },
            { text: "Certain conditions, including diabetes and hypothyroidism" },
          ],
        },
        { type: "h2", text: "Why It Often Goes Unnoticed" },
        { type: "p", text: "High cholesterol doesn't cause pain, fatigue, or any noticeable symptom in most people. The only way to know your levels is through a blood test, which is why routine lab work matters even when you feel completely fine. By the time symptoms of heart disease appear, plaque buildup has often been developing for years." },
        { type: "link", text: "Cholesterol screening, blood pressure monitoring and diabetes care are all part of our ", linkText: "internal medicine services", to: "/internal-medicine", after: " in Salmiya." },
        { type: "h2", text: "How It's Treated" },
        {
          type: "ul",
          items: [
            { lead: "Dietary changes", text: "Reducing saturated fat, increasing fiber, and incorporating more unsaturated fats (like those in fish, nuts, and olive oil) can meaningfully improve cholesterol levels." },
            { lead: "Exercise", text: "Regular physical activity raises HDL and helps lower triglycerides, even without significant weight loss." },
            { lead: "Weight management", text: "Losing even a modest amount of weight can improve overall lipid levels." },
            { lead: "Medication", text: "Statins are the most commonly prescribed treatment for high LDL, particularly for patients with additional risk factors like diabetes, high blood pressure, or a family history of heart disease. Other medications may be used depending on the specific lipid pattern." },
            { lead: "Managing underlying conditions", text: "Treating related issues like diabetes or thyroid dysfunction often improves cholesterol levels as a secondary benefit." },
          ],
        },
        { type: "h2", text: "When to Get Tested" },
        { type: "p", text: "Guidelines generally recommend a baseline lipid panel in early adulthood, with regular retesting every four to six years for average-risk adults, and more frequently for those with risk factors like a family history of heart disease, diabetes, or existing high cholesterol. If it's been a few years since your last check, it's a good time to get tested." },
        { type: "link", text: "Not sure where your cholesterol stands? Book a consultation with Cedar Clinic's ", linkText: "internal medicine team", to: "/internal-medicine", after: " for a full lipid panel and a plan based on your actual numbers." },
      ],
    },
  },
  bouhadiba: bouhadibaPost,
  implants: implantsPost,
  whitening: whiteningPost,
};

export function getPostContent(key: PostKey, locale: string): PostContent {
  const byLocale = blogPosts[key];
  const lang = (["en", "es", "ar", "fr"] as const).includes(locale as Locale)
    ? (locale as Locale)
    : "en";
  return byLocale[lang] ?? byLocale.en!;
}
