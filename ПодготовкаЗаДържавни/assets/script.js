document.addEventListener("DOMContentLoaded", function() {
    // Автоматично добавяне на "Задача №" пред всяка задача
    const tasks = document.querySelectorAll('.task');
    tasks.forEach((task, index) => {
        const label = document.createElement('strong');
        label.innerHTML = `Задача ${index + 1}: `;
        task.prepend(label);
    });

    const glossary = {
        coordinate_system: {
            title: "Координатна система",
            definition: "Система от оси и начало, чрез която всяка точка в равнината или пространството се задава с координати."
        },
        affine_coordinate_system: {
            title: "Афинна координатна система",
            definition: "Координатна система с начало и базис; достатъчна за описване на линейни зависимости, прави и афинни преобразувания."
        },
        cartesian_coordinate_system: {
            title: "Декартова координатна система",
            definition: "Афинна система с ортонормиран базис; позволява измерване на дължини и ъгли чрез скаларно произведение."
        },
        line: {
            title: "Права",
            definition: "Безкрайно множество от точки в равнината, определено от точка и посока, или от линейно уравнение от първа степен."
        },
        direction_vector: {
            title: "Насочващ вектор",
            definition: "Ненулев вектор, който е успореден на правата и определя нейната посока."
        },
        normal_vector: {
            title: "Нормален вектор",
            definition: "Вектор, перпендикулярен на правата; в общата форма Ax + By + C = 0 това е векторът (A, B)."
        },
        parametric_equation: {
            title: "Параметрично уравнение",
            definition: "Представяне на точките на права чрез параметър λ: x = x0 + λa, y = y0 + λb."
        },
        canonical_equation: {
            title: "Канонично уравнение",
            definition: "Форма на правата (x - x0)/a = (y - y0)/b, получена от параметричното уравнение при a,b ≠ 0."
        },
        general_equation: {
            title: "Общо уравнение на права",
            definition: "Линейно уравнение от вида Ax + By + C = 0, където A и B не са едновременно нула."
        },
        cartesian_equation: {
            title: "Декартово уравнение",
            definition: "Формата y = kx + n за права, която не е успоредна на оста Oy."
        },
        slope: {
            title: "Ъглов коефициент",
            definition: "Числото k в y = kx + n; равно е на tan(α), където α е ъгълът с положителната посока на Ox."
        },
        parallel_lines: {
            title: "Успоредни прави",
            definition: "Две прави в равнината, които нямат обща точка или съвпадат; имат колинеарни нормални вектори."
        },
        perpendicular_lines: {
            title: "Перпендикулярни прави",
            definition: "Две прави, които се пресичат под прав ъгъл; еквивалентно, скаларното произведение на нормалите им е нула."
        },
        hesse_normal_form: {
            title: "Нормална форма (Хесе)",
            definition: "Запис на права като x cosφ + y sinφ - p = 0, където p е разстоянието от началото на координатите до правата."
        },
        point_line_distance: {
            title: "Разстояние от точка до права",
            definition: "Най-късото разстояние от точка до правата, измерено по перпендикуляр към нея."
        },
        half_plane: {
            title: "Полуравнина",
            definition: "Една от двете части на равнината, получени при разделяне от дадена права."
        },
        linear_inequality: {
            title: "Линейно неравенство",
            definition: "Неравенство от вида Ax + By + C > 0 или < 0; геометрично описва полуравнина."
        },
        two_point_equation: {
            title: "Права през две точки",
            definition: "Формула за права, определена от две различни точки A(x1,y1), B(x2,y2), напр. (x-x1)/(x2-x1) = (y-y1)/(y2-y1)."
        },
        angle_between_lines: {
            title: "Ъгъл между две прави",
            definition: "По-малкият ъгъл при пресичане на две прави; намира се чрез формула с коефициентите на уравненията им."
        },
        line_bundle: {
            title: "Сноп прави",
            definition: "Еднопараметрично семейство прави, напр. g1 + λg2 = 0, което описва всички прави през общата точка на g1 и g2."
        },
        distance_between_parallel_lines: {
            title: "Разстояние между успоредни прави",
            definition: "Най-късото разстояние между две успоредни прави Ax+By+C1=0 и Ax+By+C2=0: |C1-C2|/sqrt(A^2+B^2)."
        },
        plane: {
            title: "Равнина",
            definition: "Двумерно афинно множество в пространството, зададено например от точка и два неколинеарни вектора или чрез линейно уравнение."
        },
        vector_parametric_plane: {
            title: "Векторно-параметрично уравнение на равнина",
            definition: "Запис на равнина във вид r = r0 + λa + μb, където a и b са неколинеарни вектори."
        },
        scalar_parametric_plane: {
            title: "Скаларни параметрични уравнения на равнина",
            definition: "Координатен запис на векторно-параметричната форма: x=x0+λa1+μb1, y=y0+λa2+μb2, z=z0+λa3+μb3."
        },
        plane_normal_vector: {
            title: "Нормален вектор на равнина",
            definition: "Вектор, перпендикулярен на всички посоки в равнината; в Ax+By+Cz+D=0 това е (A,B,C)."
        },
        general_plane_equation: {
            title: "Общо уравнение на равнина",
            definition: "Линейно уравнение от вида Ax+By+Cz+D=0, където A, B и C не са едновременно нула."
        },
        normal_plane_equation: {
            title: "Нормално уравнение на равнина",
            definition: "Форма x cosα + y cosβ + z cosγ - p = 0 с единична нормала и p като разстояние от началото."
        },
        point_plane_distance: {
            title: "Разстояние от точка до равнина",
            definition: "Перпендикулярното разстояние от точка M(x1,y1,z1) до Ax+By+Cz+D=0: |Ax1+By1+Cz1+D|/sqrt(A^2+B^2+C^2)."
        },
        half_space: {
            title: "Полупространство",
            definition: "Една от двете области, на които равнината Ax+By+Cz+D=0 разделя пространството: Ax+By+Cz+D > 0 или < 0."
        },
        space_line: {
            title: "Права в пространството",
            definition: "Едномерно афинно множество в R3, зададено от точка и насочващ вектор; има параметрична и канонична форма."
        },
        standard_coordinates_rn: {
            title: "Стандартна координатна система в R^n",
            definition: "Координатна система, зададена от началото и стандартния базис e1,...,en; всеки вектор се описва еднозначно с координати."
        },
        linear_span: {
            title: "Линейна обвивка",
            definition: "Множеството от всички линейни комбинации на дадена система вектори."
        },
        linearly_independent_system: {
            title: "Линейно независима система",
            definition: "Система вектори, за която единствената линейна комбинация с нулев резултат е тривиалната (всички коефициенти са нула)."
        },
        basis_linear_space: {
            title: "Базис",
            definition: "Линейно независима система, която поражда цялото пространство или подпространство."
        },
        dimension_linear_space: {
            title: "Размерност",
            definition: "Броят на векторите в произволен базис на линейното пространство."
        },
        rank_vector_system: {
            title: "Ранг на система от вектори",
            definition: "Максималният брой линейно независими вектори в системата."
        },
        elementary_vector_transformations: {
            title: "Елементарни преобразувания",
            definition: "Размяна на вектори, умножение на вектор с ненулево число и добавяне на кратен на друг вектор."
        },
        echelon_form: {
            title: "Ешелонна форма",
            definition: "Стъпаловидна матрична форма, при която водещите елементи на ненулевите редове се изместват надясно."
        },
        matrix_rank: {
            title: "Ранг на матрица",
            definition: "Рангът на системата от редовете (или колоните) на матрицата."
        },
        homogeneous_linear_system: {
            title: "Хомогенна линейна система",
            definition: "Система от линейни уравнения с нулеви свободни членове."
        },
        solution_space: {
            title: "Пространство на решенията",
            definition: "Множеството на всички решения на хомогенна система; то е линейно подпространство."
        },
        augmented_matrix: {
            title: "Разширена матрица",
            definition: "Матрицата, получена от матрицата на коефициентите чрез добавяне на колоната на свободните членове."
        },
        rouche_capelli_theorem: {
            title: "Теорема на Руше-Капели",
            definition: "Линейна система е съвместима точно тогава, когато рангът на матрицата на коефициентите е равен на ранга на разширената матрица."
        },
        consistent_system: {
            title: "Съвместима система",
            definition: "Линейна система, която има поне едно решение."
        },
        fundamental_solution_set: {
            title: "Фундаментална система от решения",
            definition: "Система от линейно независими решения на хомогенна система, която поражда цялото пространство от решения."
        },
        coefficient_coordinate_system: {
            title: "Координатна система на коефициентите",
            definition: "Представяне на полином чрез вектор от коефициенти в F^(n+1): (a0,a1,...,an)."
        },
        polynomial_root: {
            title: "Корен (нула) на полином",
            definition: "Елемент α от поле или разширение, за който f(α)=0."
        },
        bezout_theorem_polynomials: {
            title: "Твърдение на Безу за полиноми",
            definition: "За α в полето: f(α)=0 точно тогава, когато (x-α) дели f(x)."
        },
        irreducible_polynomial: {
            title: "Неразложим полином",
            definition: "Полином с положителна степен, който не може да се представи като произведение на два полинома с по-ниски степени."
        },
        quotient_ring_field: {
            title: "Факторпръстен F[x]/(p)",
            definition: "Класове по идеала (p); той е поле точно когато p е неразложим над F."
        },
        splitting_field: {
            title: "Поле на разлагане",
            definition: "Най-малкото разширение на F, в което полиномът се разлага на линейни множители."
        },
        vieta_formulas: {
            title: "Формули на Виет",
            definition: "Равенства между симетричните суми на корените и коефициентите на полинома."
        },
        root_multiplicity: {
            title: "Кратност на корен",
            definition: "α е k-кратен корен, ако (x-α)^k дели f(x), но (x-α)^(k+1) не дели f(x)."
        },
        polynomial_derivative: {
            title: "Производна на полином",
            definition: "Полиномът f'(x), получен чрез формалното диференциране по степените на x."
        },
        gcd_polynomials: {
            title: "НОД на полиноми",
            definition: "Полином с максимална степен, който дели едновременно двата полинома (до асоциираност)."
        },
        field_characteristic: {
            title: "Характеристика на поле",
            definition: "Най-малкото положително n, за което n·1=0; ако такова няма, характеристиката е 0."
        },
        permutation_variables: {
            title: "Пермутация на променливи",
            definition: "Пренареждане на променливите x1,...,xn; използва се при проверка за симетричност."
        },
        symmetric_polynomial: {
            title: "Симетричен полином",
            definition: "Полином, който не се променя при произволна пермутация на променливите си."
        },
        elementary_symmetric_polynomials: {
            title: "Елементарни симетрични полиноми",
            definition: "σ1,...,σn - сумите на всички произведения от 1,2,...,n различни променливи."
        },
        leading_monomial: {
            title: "Главен едночлен",
            definition: "Най-големият едночлен на полином според фиксирана наредба на едночлените."
        },
        fundamental_theorem_symmetric: {
            title: "Основна теорема за симетрични полиноми",
            definition: "Всеки симетричен полином се представя като полином от елементарните симетрични полиноми σ1,...,σn."
        },
        polynomial_discriminant: {
            title: "Дискриминанта на полином",
            definition: "D(f)=a_n^(2n-2)·Π_{i<j}(α_i-α_j)^2; D(f)=0 точно когато полиномът има кратен корен."
        },
        coordinate_system_plane: {
            title: "Декартова координатна система в равнината",
            definition: "Система от две взаимно перпендикулярни оси Ox и Oy, в която точките се задават с координати (x,y)."
        },
        continuity_point: {
            title: "Непрекъснатост в точка",
            definition: "Функцията е непрекъсната в x0, ако lim_{x→x0} f(x) съществува и е равна на f(x0)."
        },
        continuity_interval: {
            title: "Непрекъснатост в интервал",
            definition: "Функцията е непрекъсната в интервал, ако е непрекъсната във всяка негова точка."
        },
        cauchy_epsilon_delta: {
            title: "Определение на Коши (ε-δ)",
            definition: "За всяко ε>0 съществува δ>0 така, че |x-x0|<δ води до |f(x)-f(x0)|<ε."
        },
        heine_sequential: {
            title: "Определение на Хайне",
            definition: "За всяка редица xn→x0 (xn в областта) е изпълнено f(xn)→f(x0)."
        },
        one_sided_limits: {
            title: "Едностранни граници",
            definition: "Граници при приближаване към точка само отляво или само отдясно."
        },
        monotone_function: {
            title: "Монотонна функция",
            definition: "Функция, която е само растяща или само намаляваща в даден интервал."
        },
        jump_discontinuity: {
            title: "Скок на функция",
            definition: "Разликата между дясната и лявата граница в точка: f(x0+0)-f(x0-0)."
        },
        intermediate_value_theorem: {
            title: "Теорема за междинните стойности",
            definition: "Непрекъсната функция в [a,b] приема всяка стойност между f(a) и f(b)."
        },
        bolzano_root_theorem: {
            title: "Теорема на Болцано за корен",
            definition: "Ако f е непрекъсната в [a,b] и f(a)·f(b)<0, то съществува x0 в (a,b) с f(x0)=0."
        },
        weierstrass_theorem: {
            title: "Теорема на Вайерщрас",
            definition: "Непрекъсната функция в краен затворен интервал е ограничена и достига максимум и минимум."
        },
        number_line_coordinates: {
            title: "Координатна система на числовата ос",
            definition: "Едномерна координатна система, в която всяко реално число е точка от оста с координата x."
        },
        recursive_function: {
            title: "Рекурсивна функция",
            definition: "Изчислима функция върху естествените числа; в темата тя задава ефективна оценка за точност."
        },
        effective_convergence_sequence: {
            title: "Ефективна сходимост на редица",
            definition: "Редицата an клони ефективно към a, ако има рекурсивна δ(k) с n>δ(k) => |an-a|<1/(k+1)."
        },
        standard_approximating_sequence: {
            title: "Стандартно апроксимираща редица",
            definition: "Редицa от рационални an с |an-a|<1/(n+1) за всяко n."
        },
        effectively_convergent_series: {
            title: "Ефективно сходящ ред",
            definition: "Безкраен ред е ефективно сходящ, ако редицата от частичните му суми е ефективно сходяща."
        },
        partial_sums_sequence: {
            title: "Редицa от частични суми",
            definition: "Последователността sn=u0+u1+...+un на даден безкраен ред."
        },
        absolute_convergence: {
            title: "Абсолютна сходимост",
            definition: "Редът Σun е абсолютно сходящ, ако редът Σ|un| е сходящ."
        },
        ratio_test: {
            title: "Критерий на Даламбер (отношения)",
            definition: "Ако за достатъчно големи i е |u_{i+1}/u_i| ≤ q < 1, то редът Σui е сходящ."
        },
        leibniz_series_test: {
            title: "Критерий на Лайбниц",
            definition: "За намаляваща към 0 редица an редът a0-a1+a2-a3+... е сходящ; остатъкът се оценява с първия изпуснат член."
        },
        operating_system: {
            title: "Операционна система",
            definition: "Системен софтуер, който управлява хардуерните ресурси и предоставя услуги към приложенията."
        },
        von_neumann_architecture: {
            title: "Архитектура на фон Нойман",
            definition: "Модел с обща памет за данни и инструкции, CPU и входно-изходни устройства."
        },
        cpu: {
            title: "CPU (централен процесор)",
            definition: "Изпълнява инструкции, управлява аритметично-логическата обработка и координира работата на системата."
        },
        ram: {
            title: "RAM",
            definition: "Оперативна памет с бърз достъп, в която се държат активните програми и данни."
        },
        cache_memory: {
            title: "Кеш памет",
            definition: "Малка, много бърза памет между CPU и RAM за намаляване на средното време за достъп."
        },
        virtual_memory: {
            title: "Виртуална памет",
            definition: "Механизъм за логическо разширяване на RAM чрез използване на вторична памет (диск/SSD)."
        },
        hypervisor: {
            title: "Хипервайзор",
            definition: "Софтуерен слой, който създава и управлява виртуални машини върху физически хардуер."
        },
        binary_system: {
            title: "Двоична бройна система",
            definition: "Позиционна система с основа 2 и цифри 0 и 1."
        },
        hex_system: {
            title: "Шестнадесетична система",
            definition: "Позиционна система с основа 16 и цифри 0-9, A-F."
        },
        horner_method: {
            title: "Формула на Хорнер",
            definition: "Ефективен итеративен метод за пресмятане на стойност на полином/позиционен запис."
        },
        kernel: {
            title: "Ядро (Kernel)",
            definition: "Основната част на ОС, която работи в привилегирован режим и управлява критични ресурси."
        },
        process: {
            title: "Процес",
            definition: "Изпълняваща се програма със собствено адресно пространство и системно състояние."
        },
        thread: {
            title: "Нишка",
            definition: "Най-малката единица за планиране в процес; нишките споделят паметта на процеса."
        },
        file_system: {
            title: "Файлова система",
            definition: "Структура и правила за организация, достъп и управление на файлове върху носител."
        },
        scheduler: {
            title: "Scheduler",
            definition: "Подсистема на ОС, която определя кой процес/нишка се изпълнява в даден момент."
        },
        gui: {
            title: "GUI",
            definition: "Графичен потребителски интерфейс с прозорци, менюта и визуални контроли."
        },
        cli: {
            title: "CLI",
            definition: "Текстов интерфейс за работа с команди през shell."
        },
        osi_model: {
            title: "OSI модел",
            definition: "Седемслоен референтен модел за мрежова комуникация."
        },
        tcp_ip_model: {
            title: "TCP/IP модел",
            definition: "Практически модел на Интернет с четири слоя: Link, Internet, Transport, Application."
        },
        ethernet: {
            title: "Ethernet",
            definition: "Стандарт за локални мрежи на ниво Data Link, използващ кадри и MAC адресиране."
        },
        csma_cd: {
            title: "CSMA/CD",
            definition: "Метод за достъп до споделена среда с откриване на колизии (исторически за half-duplex Ethernet)."
        },
        ipv4: {
            title: "IPv4",
            definition: "Протокол за мрежово адресиране с 32-битови адреси."
        },
        ipv6: {
            title: "IPv6",
            definition: "Следващо поколение IP протокол със 128-битови адреси."
        },
        tcp: {
            title: "TCP",
            definition: "Надежден транспортен протокол с установяване на връзка, контрол на потока и повторно предаване."
        },
        udp: {
            title: "UDP",
            definition: "Лек транспортен протокол без установяване на връзка и без гаранция за доставка."
        },
        port: {
            title: "Порт",
            definition: "Числов идентификатор за конкретна мрежова услуга в рамките на хост."
        },
        dns: {
            title: "DNS",
            definition: "Система за превод на домейн имена към IP адреси и други записи."
        },
        dhcp: {
            title: "DHCP",
            definition: "Протокол за автоматична конфигурация на IP параметри на клиентски устройства."
        },
        http: {
            title: "HTTP",
            definition: "Протокол за уеб обмен тип request/response."
        },
        https: {
            title: "HTTPS",
            definition: "HTTP върху TLS за защитена и автентична уеб комуникация."
        },
        smtp: {
            title: "SMTP",
            definition: "Протокол за изпращане на електронна поща."
        },
        imap: {
            title: "IMAP",
            definition: "Протокол за достъп и синхронизация на поща, съхранявана на сървър."
        },
        pop3: {
            title: "POP3",
            definition: "Протокол за изтегляне на поща от сървър към клиент."
        },
        ftp: {
            title: "FTP",
            definition: "Протокол за трансфер на файлове между клиент и сървър."
        },
        phishing: {
            title: "Фишинг",
            definition: "Социално-инженерна атака за кражба на чувствителни данни чрез измамни съобщения/страници."
        },
        ddos: {
            title: "DDoS",
            definition: "Разпределена атака за отказ на услуга чрез масов трафик от множество източници."
        },
        firewall: {
            title: "Firewall",
            definition: "Механизъм/устройство за филтриране на мрежов трафик според правила за сигурност."
        },
        tls: {
            title: "TLS",
            definition: "Криптографски протокол за защита на връзки (конфиденциалност, цялост, автентичност)."
        },
        procedural_programming: {
            title: "Процедурно програмиране",
            definition: "Парадигма, която организира решението като последователност от инструкции и функции."
        },
        control_flow: {
            title: "Управляващ поток",
            definition: "Пътят на изпълнение в програмата: последователност, разклонение, цикли."
        },
        recursion: {
            title: "Рекурсия",
            definition: "Техника, при която функция извиква себе си с по-малка подзадача."
        },
        iterator: {
            title: "Итератор",
            definition: "Обект, който връща последователно елементи от колекция."
        },
        generator: {
            title: "Генератор",
            definition: "Итератор, който генерира стойности лениво, обикновено чрез yield."
        },
        decorator: {
            title: "Декоратор",
            definition: "Функция, която приема функция/клас и връща разширена версия с допълнително поведение."
        },
        oop: {
            title: "Обектно-ориентирано програмиране",
            definition: "Парадигма, базирана на класове, обекти, капсулиране, наследяване и полиморфизъм."
        },
        class_term: {
            title: "Клас",
            definition: "Шаблон за създаване на обекти с атрибути и методи."
        },
        object_term: {
            title: "Обект",
            definition: "Конкретен екземпляр на клас."
        },
        attribute_term: {
            title: "Атрибут",
            definition: "Свойство (данна), асоциирана с обект или клас."
        },
        method_term: {
            title: "Метод",
            definition: "Функция, дефинирана в клас и извиквана чрез обект или клас."
        },
        inheritance_term: {
            title: "Наследяване",
            definition: "Механизъм, при който клас-наследник получава и разширява функционалност от базов клас."
        },
        polymorphism_term: {
            title: "Полиморфизъм",
            definition: "Възможност различни обекти да се използват чрез общ интерфейс."
        },
        abstraction_term: {
            title: "Абстракция",
            definition: "Скриване на детайла и показване само на същественото поведение."
        },
        encapsulation_term: {
            title: "Капсулиране",
            definition: "Ограничаване на директния достъп до вътрешното състояние на обекта."
        },
        exception_term: {
            title: "Изключение",
            definition: "Събитие за грешка/особен случай, обработвано с try/except/finally."
        },
        serialization_term: {
            title: "Сериализация",
            definition: "Преобразуване на обект в формат за съхранение или пренос."
        },
        deserialization_term: {
            title: "Десериализация",
            definition: "Обратно преобразуване от сериализиран формат към обект."
        },
        stack_term: {
            title: "Стек",
            definition: "Линейна структура LIFO (последен влязъл, първи излязъл)."
        },
        queue_term: {
            title: "Опашка",
            definition: "Линейна структура FIFO (първи влязъл, първи излязъл)."
        },
        deque_term: {
            title: "Дек",
            definition: "Двустранна опашка с операции в двата края."
        },
        linked_list_term: {
            title: "Свързан списък",
            definition: "Линейна структура от възли, свързани чрез указатели."
        },
        binary_tree_term: {
            title: "Бинарно дърво",
            definition: "Дървовидна структура, в която всеки възел има най-много две деца."
        },
        bst_term: {
            title: "Двоично дърво за търсене",
            definition: "Бинарно дърво с подредба: ляво < възел < дясно."
        },
        dfs_term: {
            title: "DFS",
            definition: "Обход в дълбочина на граф/дърво."
        },
        bfs_term: {
            title: "BFS",
            definition: "Обход в широчина на граф/дърво."
        },
        graph_term: {
            title: "Граф",
            definition: "Структура от върхове и ребра, описваща отношения/връзки."
        },
        dijkstra_term: {
            title: "Алгоритъм на Dijkstra",
            definition: "Алгоритъм за най-кратки пътища от източник при неотрицателни тегла."
        },
        binary_search_term: {
            title: "Двоично търсене",
            definition: "Търсене в сортиран масив чрез делене на интервала на две."
        },
        greedy_term: {
            title: "Лаком алгоритъм",
            definition: "Подход с локално най-добър избор на всяка стъпка."
        },
        dp_term: {
            title: "Динамично програмиране",
            definition: "Метод с оптимална подструктура и запаметяване на подзадачи."
        },
        backtracking_term: {
            title: "Backtracking",
            definition: "Търсене с връщане назад при невалидни/неоптимални клонове."
        },
        database_term: {
            title: "База данни",
            definition: "Организирано множество от свързани данни за ефективно съхранение и извличане."
        },
        dbms_term: {
            title: "СУБД",
            definition: "Софтуер за създаване, управление, заявки и защита на бази данни."
        },
        normalization_term: {
            title: "Нормализация",
            definition: "Процес за структуриране на таблици с цел минимизиране на излишъка и аномалиите."
        },
        sql_term: {
            title: "SQL",
            definition: "Език за дефиниране и манипулиране на данни в релационни бази данни."
        },
        mvc_term: {
            title: "MVC",
            definition: "Архитектурен модел: Model (данни), View (визуализация), Controller (управление)."
        },
        orm_term: {
            title: "ORM",
            definition: "Съпоставяне между обектен модел и релационна база данни."
        },
        html_term: {
            title: "HTML",
            definition: "Маркиращ език за структура на уеб страници."
        },
        css_term: {
            title: "CSS",
            definition: "Език за стилове и визуално оформление на уеб съдържание."
        },
        javascript_term: {
            title: "JavaScript",
            definition: "Скриптов език за динамика и интерактивност в уеб."
        },
        accessibility_term: {
            title: "Достъпност (Accessibility)",
            definition: "Проектиране на съдържание, използваемо и от хора със зрителни, слухови, двигателни и когнитивни затруднения."
        },
        animation_term: {
            title: "Анимация",
            definition: "Промяна на свойства на обекти във времето за визуален ефект/симулация."
        }
    };

    const overlay = document.createElement("div");
    overlay.className = "term-popup-overlay";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = `
        <div class="term-popup" role="dialog" aria-modal="true" aria-labelledby="term-popup-title">
            <button class="term-popup-close" type="button" aria-label="Затвори">×</button>
            <h3 id="term-popup-title"></h3>
            <p class="term-popup-definition"></p>
        </div>
    `;
    document.body.appendChild(overlay);

    const titleEl = overlay.querySelector("#term-popup-title");
    const definitionEl = overlay.querySelector(".term-popup-definition");
    const closeBtn = overlay.querySelector(".term-popup-close");
    const popup = overlay.querySelector(".term-popup");

    function closePopup() {
        overlay.classList.remove("is-visible");
        overlay.setAttribute("aria-hidden", "true");
    }

    function englishFromKey(termKey) {
        if (!termKey) {
            return "Term";
        }
        const acronyms = new Set(["cpu", "ram", "dns", "dhcp", "http", "https", "smtp", "imap", "pop3", "ftp", "sql", "mvc", "orm", "dfs", "bfs", "tcp", "udp", "ipv4", "ipv6", "osi", "tls", "gui", "cli", "oop", "adt", "bst"]);
        return termKey
            .split("_")
            .map((w) => (acronyms.has(w.toLowerCase()) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
            .join(" ");
    }

    function openPopup(termKey) {
        const termInfo = glossary[termKey];
        if (!termInfo) {
            return;
        }
        const bgTitle = termInfo.title || "Термин";
        const enTitle = termInfo.en || englishFromKey(termKey);
        titleEl.textContent = bgTitle.includes("(") ? bgTitle : `${bgTitle} (${enTitle})`;
        definitionEl.textContent = termInfo.definition || "Определението за този термин ще бъде добавено.";
        overlay.classList.add("is-visible");
        overlay.setAttribute("aria-hidden", "false");
        closeBtn.focus();
    }

    function bindPopupTargets(selector) {
        const targets = document.querySelectorAll(selector);
        targets.forEach((termEl) => {
            if (termEl.dataset.popupBound === "1") {
                return;
            }
            termEl.dataset.popupBound = "1";
            termEl.setAttribute("tabindex", "0");
            termEl.setAttribute("role", "button");
            termEl.setAttribute("aria-haspopup", "dialog");
            termEl.addEventListener("click", () => openPopup(termEl.dataset.term));
            termEl.addEventListener("keydown", (event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openPopup(termEl.dataset.term);
                }
            });
        });
    }

    bindPopupTargets(".term[data-term]");

    closeBtn.addEventListener("click", closePopup);
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closePopup();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && overlay.classList.contains("is-visible")) {
            closePopup();
        }
    });
    popup.addEventListener("click", (event) => event.stopPropagation());

    function shuffle(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function prepareProofBlocks() {
        const proofs = document.querySelectorAll(".proof");
        proofs.forEach((proofEl) => {
            if (proofEl.dataset.enhanced === "1") {
                return;
            }
            proofEl.dataset.enhanced = "1";

            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "proof-inline-toggle";
            toggleBtn.textContent = "Скрий доказателството";

            const body = document.createElement("div");
            body.className = "proof-body";
            while (proofEl.firstChild) {
                body.appendChild(proofEl.firstChild);
            }

            proofEl.appendChild(toggleBtn);
            proofEl.appendChild(body);

            toggleBtn.addEventListener("click", () => {
                const collapsed = proofEl.classList.toggle("collapsed");
                toggleBtn.textContent = collapsed ? "Покажи доказателството" : "Скрий доказателството";
            });
        });
    }

    function setAllProofsCollapsed(collapsed) {
        const proofs = document.querySelectorAll(".proof");
        proofs.forEach((proofEl) => {
            const btn = proofEl.querySelector(".proof-inline-toggle");
            proofEl.classList.toggle("collapsed", collapsed);
            if (btn) {
                btn.textContent = collapsed ? "Покажи доказателството" : "Скрий доказателството";
            }
        });
    }

    function autoLinkTermsInText() {
        const aliases = [
            ["Операционна система", "operating_system"],
            ["операционна система", "operating_system"],
            ["архитектура на фон Нойман", "von_neumann_architecture"],
            ["процес", "process"],
            ["нишка", "thread"],
            ["ядро", "kernel"],
            ["хипервайзор", "hypervisor"],
            ["OSI", "osi_model"],
            ["TCP/IP", "tcp_ip_model"],
            ["DNS", "dns"],
            ["SMTP", "smtp"],
            ["IMAP", "imap"],
            ["POP3", "pop3"],
            ["HTTP", "http"],
            ["HTTPS", "https"],
            ["FTP", "ftp"],
            ["DHCP", "dhcp"],
            ["TCP", "tcp"],
            ["UDP", "udp"],
            ["порт", "port"],
            ["рекурсия", "recursion"],
            ["итератор", "iterator"],
            ["генератор", "generator"],
            ["декоратор", "decorator"],
            ["клас", "class_term"],
            ["обект", "object_term"],
            ["наследяване", "inheritance_term"],
            ["полиморфизъм", "polymorphism_term"],
            ["капсулиране", "encapsulation_term"],
            ["абстракция", "abstraction_term"],
            ["изключение", "exception_term"],
            ["стек", "stack_term"],
            ["опашка", "queue_term"],
            ["граф", "graph_term"],
            ["SQL", "sql_term"],
            ["ORM", "orm_term"],
            ["MVC", "mvc_term"],
            ["HTML", "html_term"],
            ["CSS", "css_term"],
            ["JavaScript", "javascript_term"]
        ];

        const skipTags = new Set(["SCRIPT", "STYLE", "PRE", "CODE", "TEXTAREA", "A"]);
        const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        const nodes = [];
        let node;
        while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent || skipTags.has(parent.tagName) || parent.closest(".term")) {
                continue;
            }
            if (node.nodeValue && node.nodeValue.trim()) {
                nodes.push(node);
            }
        }

        nodes.forEach((textNode) => {
            const original = textNode.nodeValue || "";
            let converted = original;

            for (const [phrase, key] of aliases) {
                if (!glossary[key] || !converted.includes(phrase)) {
                    continue;
                }
                const re = new RegExp(escapeRegExp(phrase), "g");
                converted = converted.replace(
                    re,
                    `<span class="term" data-term="${key}">${phrase}</span>`
                );
            }

            if (converted !== original && textNode.parentNode) {
                const wrapper = document.createElement("span");
                wrapper.innerHTML = converted;
                const frag = document.createDocumentFragment();
                while (wrapper.firstChild) {
                    frag.appendChild(wrapper.firstChild);
                }
                textNode.parentNode.replaceChild(frag, textNode);
            }
        });

        bindPopupTargets(".term[data-term]");
    }

    function buildInteractiveLab() {
        const container = document.querySelector(".container");
        const navFooter = document.querySelector(".nav-footer");
        const tocLinks = document.querySelectorAll(".toc a");
        const termNodes = document.querySelectorAll(".term[data-term]");

        if (!container || tocLinks.length === 0) {
            return;
        }

        prepareProofBlocks();

        const pageKey = `${location.pathname}#study-checklist`;
        const savedChecklist = JSON.parse(localStorage.getItem(pageKey) || "{}");
        const termKeys = [...new Set(Array.from(termNodes).map((el) => el.dataset.term).filter((key) => glossary[key]))];
        const quizPool = termKeys.length >= 4 ? termKeys : Object.keys(glossary);
        const sectionTitles = Array.from(tocLinks).map((a) => a.textContent.trim());

        const lab = document.createElement("section");
        lab.className = "topic-section interactive-lab";
        lab.id = "interactive-lab";
        lab.innerHTML = `
            <h2>Интерактивна самопроверка</h2>
            <div class="study-controls">
                <button type="button" class="btn-collapse-proofs">Скрий всички доказателства</button>
                <button type="button" class="btn-expand-proofs">Покажи всички доказателства</button>
            </div>
            <div class="study-columns">
                <div class="study-card">
                    <h3>Контролен списък</h3>
                    <p>Отбелязвай разделите, които вече можеш да обясниш самостоятелно.</p>
                    <ul class="study-checklist"></ul>
                    <button type="button" class="btn-reset-checklist">Нулирай отметките</button>
                </div>
                <div class="study-card">
                    <h3>Бърз тест (термини)</h3>
                    <p>Избери правилния термин за всяка дефиниция.</p>
                    <div class="mini-quiz"></div>
                </div>
            </div>
        `;

        const checklistEl = lab.querySelector(".study-checklist");
        sectionTitles.forEach((title, idx) => {
            const itemKey = `s${idx}`;
            const li = document.createElement("li");
            li.innerHTML = `
                <label>
                    <input type="checkbox" data-key="${itemKey}">
                    <span>${title}</span>
                </label>
            `;
            const checkbox = li.querySelector("input");
            checkbox.checked = Boolean(savedChecklist[itemKey]);
            checkbox.addEventListener("change", () => {
                savedChecklist[itemKey] = checkbox.checked;
                localStorage.setItem(pageKey, JSON.stringify(savedChecklist));
            });
            checklistEl.appendChild(li);
        });

        const resetBtn = lab.querySelector(".btn-reset-checklist");
        resetBtn.addEventListener("click", () => {
            checklistEl.querySelectorAll("input[type='checkbox']").forEach((cb) => {
                cb.checked = false;
            });
            localStorage.setItem(pageKey, JSON.stringify({}));
        });

        lab.querySelector(".btn-collapse-proofs").addEventListener("click", () => setAllProofsCollapsed(true));
        lab.querySelector(".btn-expand-proofs").addEventListener("click", () => setAllProofsCollapsed(false));

        const quizRoot = lab.querySelector(".mini-quiz");
        if (quizPool.length >= 4) {
            const questionKeys = shuffle(quizPool).slice(0, Math.min(5, quizPool.length));
            questionKeys.forEach((correctKey, index) => {
                const distractors = shuffle(quizPool.filter((k) => k !== correctKey)).slice(0, 3);
                const optionKeys = shuffle([correctKey, ...distractors]);
                const qWrap = document.createElement("fieldset");
                qWrap.className = "quiz-question";
                const definition = glossary[correctKey].definition;
                qWrap.innerHTML = `<legend>${index + 1}. ${definition}</legend>`;

                optionKeys.forEach((key) => {
                    const id = `q${index}-${key}`;
                    const option = document.createElement("label");
                    option.className = "quiz-option";
                    option.innerHTML = `
                        <input type="radio" name="q${index}" value="${key}" id="${id}">
                        <span>${glossary[key].title}</span>
                    `;
                    qWrap.appendChild(option);
                });
                qWrap.dataset.correct = correctKey;
                quizRoot.appendChild(qWrap);
            });

            const checkBtn = document.createElement("button");
            checkBtn.type = "button";
            checkBtn.className = "btn-check-quiz";
            checkBtn.textContent = "Провери теста";
            const result = document.createElement("p");
            result.className = "quiz-result";

            checkBtn.addEventListener("click", () => {
                const questions = quizRoot.querySelectorAll(".quiz-question");
                let score = 0;
                questions.forEach((q) => {
                    const selected = q.querySelector("input:checked");
                    const isCorrect = selected && selected.value === q.dataset.correct;
                    q.classList.toggle("correct", Boolean(isCorrect));
                    q.classList.toggle("wrong", Boolean(selected) && !isCorrect);
                    if (isCorrect) {
                        score += 1;
                    }
                });
                result.textContent = `Резултат: ${score}/${questions.length}`;
            });

            quizRoot.appendChild(checkBtn);
            quizRoot.appendChild(result);
        } else {
            quizRoot.innerHTML = "<p>Няма достатъчно термини за тест.</p>";
        }

        if (navFooter) {
            container.insertBefore(lab, navFooter);
        } else {
            container.appendChild(lab);
        }
    }

    autoLinkTermsInText();
    buildInteractiveLab();
    console.log("Подготовката за ФМИ е заредена успешно!");
});

// Функция за показване/скриване на решение (ако решиш да добавяш такива)
function toggleSolution(id) {
    const sol = document.getElementById(id);
    if (sol.style.display === "none") {
        sol.style.display = "block";
    } else {
        sol.style.display = "none";
    }
}
