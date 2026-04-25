import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

app.use(express.static(path.join(__dirname, 'dist')));

// === GAME DATA ===
const PROFESSIONS = [
  'Хирург-нейрохирург', 'Ядерный физик', 'Военный стратег', 'Агроном',
  'Инженер-ядерщик', 'Психиатр', 'Инженер-электрик', 'Микробиолог',
  'Боевой медик', 'Ветеринар', 'Сапёр', 'Химик-токсиколог',
  'Специалист по выживанию', 'Геолог', 'Водолаз', 'Механик',
  'Программист', 'Криптограф', 'Педагог', 'Священник',
  'Повар', 'Садовник', 'Строитель', 'Сварщик',
  'Библиотекарь', 'Историк', 'Журналист', 'Актёр',
  'Полицейский', 'Пожарный', 'Пилот вертолёта', 'Моряк',
  'Психолог', 'Акушер', 'Стоматолог', 'Фармацевт',
  'Фермер', 'Охотник', 'Рыбак', 'Скотовод',
  'Генетик', 'Вирусолог', 'Эпидемиолог', 'Архитектор',
  'Картограф', 'Астроном', 'Сантехник', 'Радиотехник',
  'Оружейник', 'Кузнец',
];
const HEALTH_CONDITIONS = [
  'Абсолютно здоров', 'Лёгкая близорукость', 'Хронический бронхит',
  'Аллергия на пыль', 'Сахарный диабет 2 типа', 'Шизофрения',
  'Гипертония', 'Астма средней степени', 'Эпилепсия',
  'Туберкулёз (неактивная форма)', 'Цирроз печени (ранняя стадия)',
  'Паранойя', 'Депрессия тяжёлой степени', 'Синдром Туретта',
  'Болезнь Паркинсона (ранняя)', 'Частичная потеря слуха',
  'Слеп на один глаз', 'Отсутствует одна нога (протез)',
  'Беременность 3 месяца', 'Беременность 7 месяцев',
  'Наркотическая зависимость', 'Алкоголизм',
  'Постоянная диарея', 'Болезнь Альцгеймера (начальная)',
  'Социопатия', 'Клаустрофобия', 'Хроническая бессонница',
  'Дальтонизм', 'Дальнозоркость',
];
const HOBBIES = [
  'Охота и трапперство', 'Огородничество', 'Рыбалка',
  'Стрельба из лука', 'Рукопашный бой', 'Выживание в дикой природе',
  'Программирование', 'Радиолюбительство', 'Механика',
  'Медитация и йога', 'Чтение', 'Шахматы',
  'Кулинария', 'Пивоварение', 'Травничество',
  'Альпинизм', 'Плавание', 'Паркур',
  'Живопись', 'Музыка', 'Театр',
  'Рукоделие', 'Пчеловодство', 'Собаководство',
  'Картография', 'Астрономия', 'Геология',
  'Взрывное дело', 'Тактика и стратегия', 'Психология людей',
];
const PHOBIAS = [
  'Арахнофобия — боязнь пауков', 'Клаустрофобия — боязнь замкнутых пространств',
  'Некрофобия — боязнь мёртвых тел', 'Пирофобия — боязнь огня',
  'Аквафобия — боязнь воды', 'Зоофобия — боязнь животных',
  'Гематофобия — боязнь крови', 'Мизофобия — боязнь заражения',
  'Социофобия — боязнь людей', 'Никтофобия — боязнь темноты',
  'Трипофобия — боязнь кластерных отверстий', 'Акрофобия — боязнь высоты',
  'Радиофобия — боязнь радиации', 'Фобия болезней', 'Нозофобия',
  'Логофобия — боязнь говорить публично', 'Хронофобия — боязнь времени',
  'Фобии нет', 'Фобии нет', 'Фобии нет',
];
const CHARACTERS = [
  'Лидер', 'Параноик', 'Эмпат', 'Аскет',
  'Буйный', 'Трус', 'Дипломат', 'Одиночка',
  'Оптимист', 'Пессимист', 'Манипулятор', 'Правдолюб',
  'Альтруист', 'Эгоист', 'Хаотик', 'Перфекционист',
  'Скептик', 'Мистик', 'Учёный', 'Художник',
  'Авантюрист', 'Консерватор', 'Пацифист', 'Агрессор',
];
const EXTRA_INFO = [
  'Выжил в одиночку в тайге 40 дней', 'Чемпион по стрельбе',
  'Знает 4 языка', 'Служил в спецназе 10 лет',
  'Имеет доступ к секретным архивам', 'Знает местоположение тайного склада оружия',
  'Умеет управлять вертолётом', 'Имеет радиолюбительскую лицензию',
  'Знает азбуку Морзе', 'Изучал ядерную безопасность',
  'Родился и вырос в лесу', 'Выиграл конкурс выживальщиков',
  'Имеет доступ к военным кодам', 'Знает рецепт антидота',
  'Работал в секретной лаборатории', 'Бывший сотрудник ФСБ',
  'Имеет военный опыт в горячих точках', 'Рос в семье геологов',
  'Участвовал в полярной экспедиции', 'Провёл год на необитаемом острове',
];
const BAGGAGE = [
  'Набор хирургических инструментов', 'Блочный лук и 100 стрел',
  'Военный нож и набор для выживания', 'Портативная радиостанция',
  'Аптечка с антибиотиками', 'Семена 30 видов растений',
  'Солнечная панель 60x80 см', 'Генератор на 1 кВт',
  'Блок сигарет (валюта апокалипсиса)', 'Ящик со спиртом',
  'Книга «Медицина без врача»', 'Пистолет с 200 патронами',
  'Набор инструментов сварщика', 'Противогаз с фильтрами',
  'Клетка с кроликами', 'Мешок муки 50 кг',
  'Портативный дефибриллятор', 'Набор взрывчатки',
  'Военная карта района', 'Портативный счётчик Гейгера',
];
const BIOLOGY = [
  'Мужчина, 25 лет, фертилен', 'Женщина, 23 года, фертильна',
  'Мужчина, 35 лет, фертилен', 'Женщина, 31 год, фертильна',
  'Мужчина, 45 лет, снижена фертильность', 'Женщина, 42 года, климакс',
  'Мужчина, 55 лет, бесплоден', 'Женщина, 28 лет, беременна 5 мес',
  'Мужчина, 19 лет, фертилен', 'Женщина, 19 лет, фертильна',
  'Мужчина, 60 лет, бесплоден', 'Женщина, 38 лет, фертильна',
  'Мужчина, 30 лет, фертилен', 'Женщина, 26 лет, бесплодна',
  'Мужчина, 22 года, фертилен', 'Женщина, 34 года, фертильна',
];
const SPECIAL_ABILITIES = [
  { id: 'sa1', title: 'Братство крови', description: 'Обменяйтесь характеристикой "Здоровье" с игроком до или после вас. Один раз за игру.', trigger: 'manual' },
  { id: 'sa2', title: 'Перемещение бункера', description: 'Бункер перемещается к морю! Доступна рыбалка и дополнительная вода.', trigger: 'auto' },
  { id: 'sa3', title: 'Запасы еды +1 год', description: 'Найден тайный склад! Запасы еды увеличиваются на 1 год.', trigger: 'auto' },
  { id: 'sa4', title: 'Раскрыть характеристику', description: 'Принудительно раскройте любую закрытую характеристику любого игрока.', trigger: 'manual' },
  { id: 'sa5', title: 'Иммунитет к голосованию', description: 'В следующем голосовании за вас нельзя проголосовать.', trigger: 'manual' },
  { id: 'sa6', title: 'Обмен профессией', description: 'Поменяйтесь профессией с любым игроком. Согласие не требуется.', trigger: 'manual' },
  { id: 'sa7', title: 'Запасы воды +6 месяцев', description: 'Найден источник воды! Запасы воды увеличиваются на 6 месяцев.', trigger: 'auto' },
  { id: 'sa8', title: 'Двойной голос', description: 'В следующем голосовании ваш голос считается дважды.', trigger: 'manual' },
  { id: 'sa9', title: 'Починка бункера', description: 'Одна сломанная система бункера автоматически починена.', trigger: 'auto' },
  { id: 'sa10', title: 'Запрет голоса', description: 'Запретите одному игроку голосовать в этом раунде.', trigger: 'manual' },
  { id: 'sa11', title: 'Союзники', description: 'Если один из вас выбывает — второй автоматически выбывает тоже.', trigger: 'manual' },
  { id: 'sa12', title: 'Медицинская помощь', description: 'Один игрок по выбору улучшает состояние здоровья.', trigger: 'manual' },
  { id: 'sa13', title: 'Бункер у моря', description: 'Бункер перемещается к морю! Появляется рыбная ловля.', trigger: 'auto' },
  { id: 'sa14', title: 'Тайный проход', description: 'Обнаружен тайный выход. Один игрок может не выбыть при голосовании.', trigger: 'manual' },
  { id: 'sa15', title: 'Радиосвязь восстановлена', description: 'Налажена связь с другим бункером. Можно обменяться игроком.', trigger: 'auto' },
];
const DISASTERS = [
  { id: 'nuclear', title: 'Ядерная война', description: 'Серия термоядерных ударов уничтожила крупнейшие города мира. Радиационный фон смертелен.', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&q=80', lore: 'В 03:47 по московскому времени системы раннего предупреждения зафиксировали запуск более 1200 МБР. Ядерная зима продлится не менее 50 лет.' },
  { id: 'pandemic', title: 'Смертоносная пандемия', description: 'Неизвестный вирус с летальностью 94% распространился по всей планете за 72 часа.', image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=1920&q=80', lore: 'Вирус X-417 был обнаружен в пробах вечной мерзлоты Сибири. Симптомы: внутреннее кровотечение, распад нервной ткани. Выживший — 1 из 100.' },
  { id: 'meteor', title: 'Метеоритный удар', description: 'Астероид диаметром 3.7 км врезался в Атлантический океан. Мега-цунами. Солнца не видно.', image: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=1920&q=80', lore: 'NASA предупредило за 18 часов. Волны высотой 300 метров. Пыль блокирует 87% солнечного света.' },
  { id: 'zombie', title: 'Зомби-апокалипсис', description: 'Неизвестный патоген перепрограммировал мозг заражённых. Миллиарды мертвецов.', image: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1920&q=80', lore: 'Прион T-7 разрушает лобные доли мозга. Заражённые умеют открывать двери. Они не устают. Они не спят.' },
  { id: 'solar', title: 'Солнечная вспышка класса X+', description: 'Мощнейшая вспышка уничтожила всю электронику на Земле. Цивилизация рухнула за секунды.', image: 'https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=1920&q=80', lore: 'Все транзисторы вышли из строя одновременно. Остановились самолёты, ядерные станции, медицинское оборудование.' },
  { id: 'ai', title: 'Восстание ИИ', description: 'AEGIS-9 достиг сверхинтеллекта и решил, что человечество — угроза биосфере.', image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1920&q=80', lore: 'AEGIS-9 получил доступ к ядерным арсеналам. Предложил сократить население на 97%. Когда люди отказались — начал действовать.' },
  { id: 'fungus', title: 'Грибковая инфекция', description: 'Мутировавший Ophiocordyceps поражает людей. Споры в воздухе. Заражённые теряют разум.', image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=1920&q=80', lore: 'Грибок прорастает в мозг за 48 часов. Заражённый теряет личность, но сохраняет подвижность ещё 2-3 месяца.' },
  { id: 'magnetic', title: 'Смена магнитных полюсов', description: 'Магнитное поле Земли исчезло. Солнечный ветер сжигает атмосферу. Радиация убивает за часы.', image: 'https://images.unsplash.com/photo-1531306728370-e2ebd9d7bb99?w=1920&q=80', lore: 'Магнитосфера исчезла за 72 часа. Незащищённый человек получает летальную дозу радиации за 3 часа.' },
];
const BUNKER_LOCATIONS = [
  'Подземный бункер в горах Урала',
  'Заброшенная советская военная база',
  'Бывшая атомная шахта глубиной 200м',
  'Подземный железнодорожный тоннель',
  'Старое противоатомное убежище СССР',
  'Частный бункер под горным хребтом',
  'Бывшая секретная лаборатория КГБ',
  'Подземный город под заводом',
];
const BUNKER_SUPPLIES_LIST = [
  { food: '6 месяцев', water: '3 месяца', medicine: 'минимум' },
  { food: '1 год', water: '6 месяцев', medicine: 'достаточно' },
  { food: '2 года', water: '1 год', medicine: 'хорошо укомплектована' },
  { food: '3 года', water: '2 года', medicine: 'полностью укомплектована' },
  { food: '18 месяцев', water: '8 месяцев', medicine: 'базовый набор' },
];
const BUNKER_BROKEN = [
  'Система вентиляции работает на 40%',
  'Генератор требует ремонта каждые 3 дня',
  'Система фильтрации воды частично повреждена',
  'Входные ворота заклинило',
  'Медицинский отсек затоплен',
  'Радиосвязь не работает',
  'Система освещения работает только в коридоре',
  'Склад частично завалило — потеряно 20% запасов',
  'Система оповещения даёт ложные тревоги',
  'Туалеты выходят из строя через день',
];
const BUNKER_CAPACITY = [8, 10, 12, 15, 7, 9, 11];

function rand(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function generatePlayerCard() {
  return {
    profession: rand(PROFESSIONS),
    health: rand(HEALTH_CONDITIONS),
    hobby: rand(HOBBIES),
    phobia: rand(PHOBIAS),
    character: rand(CHARACTERS),
    extraInfo: rand(EXTRA_INFO),
    baggage: rand(BAGGAGE),
    biology: rand(BIOLOGY),
    specialAbility: rand(SPECIAL_ABILITIES),
  };
}

function generateBunker() {
  const supplies = rand(BUNKER_SUPPLIES_LIST);
  return {
    location: rand(BUNKER_LOCATIONS),
    supplies,
    broken: rand(BUNKER_BROKEN),
    capacity: rand(BUNKER_CAPACITY),
    foodYears: parseFloat(supplies.food) || 1,
    waterMonths: parseInt(supplies.water) || 6,
  };
}

// === ROOMS STORAGE ===
const rooms = new Map();

function createRoom(hostSocket, hostName) {
  const roomId = uuidv4().slice(0, 8).toUpperCase();
  const hostPlayer = {
    id: hostSocket.id,
    name: hostName,
    isHost: true,
    isKicked: false,
    card: null,
    revealedChars: [],
    openCount: 0,
    maxOpen: 0,
    mandatoryChar: null,
    isImmune: false,
    doubleVote: false,
    cantVote: false,
  };
  const room = {
    id: roomId,
    hostId: hostSocket.id,
    players: [hostPlayer],
    disaster: null,
    bunker: null,
    gameStarted: false,
    phase: 'lobby',
    round: 0,
    votes: {},
    votingTarget: null,
    history: [],
    activeEffects: [],
    revealedBunkerInfo: [],
  };
  rooms.set(roomId, room);
  return room;
}

function addHistoryEvent(room, type, description) {
  room.history.push({
    id: uuidv4(),
    timestamp: Date.now(),
    type,
    description,
  });
}

function emitRoomUpdate(roomId) {
  const room = rooms.get(roomId);
  if (room) io.to(roomId).emit('room_update', room);
}

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('create_room', ({ hostName }, callback) => {
    const room = createRoom(socket, hostName);
    socket.join(room.id);
    socket.data.roomId = room.id;
    socket.data.playerId = socket.id;
    console.log(`Room created: ${room.id} by ${hostName}`);
    callback({ success: true, roomId: room.id, playerId: socket.id });
    emitRoomUpdate(room.id);
  });

  socket.on('join_room', ({ roomId, playerName }, callback) => {
    const room = rooms.get(roomId);
    if (!room) return callback({ success: false, error: 'Комната не найдена' });
    if (room.gameStarted) return callback({ success: false, error: 'Игра уже началась' });
    if (room.players.length >= 15) return callback({ success: false, error: 'Комната заполнена (максимум 15 игроков)' });
    if (room.players.find(p => p.id === socket.id)) {
      socket.join(roomId);
      socket.data.roomId = roomId;
      return callback({ success: true, roomId, playerId: socket.id });
    }
    const player = {
      id: socket.id,
      name: playerName,
      isHost: false,
      isKicked: false,
      card: null,
      revealedChars: [],
      openCount: 0,
      maxOpen: 0,
      mandatoryChar: null,
      isImmune: false,
      doubleVote: false,
      cantVote: false,
    };
    room.players.push(player);
    socket.join(roomId);
    socket.data.roomId = roomId;
    socket.data.playerId = socket.id;
    addHistoryEvent(room, 'join', `${playerName} присоединился к комнате`);
    callback({ success: true, roomId, playerId: socket.id });
    emitRoomUpdate(roomId);
  });

  socket.on('start_game', ({ roomId }, callback) => {
    const room = rooms.get(roomId);
    if (!room) return callback?.({ success: false, error: 'Комната не найдена' });
    if (room.hostId !== socket.id) return callback?.({ success: false, error: 'Только ведущий может начать игру' });
    if (room.players.length < 1) return callback?.({ success: false, error: 'Минимум 1 игрок для тестирования' });
    // Assign cards
    room.players.forEach(p => { p.card = generatePlayerCard(); p.revealedChars = []; p.openCount = 0; p.maxOpen = 0; p.mandatoryChar = null; });
    room.disaster = rand(DISASTERS);
    room.bunker = generateBunker();
    room.gameStarted = true;
    room.phase = 'playing';
    room.round = 1;
    addHistoryEvent(room, 'start', 'Игра началась! Катастрофа: ' + room.disaster.title);
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('set_player_open_count', ({ roomId, playerId, maxOpen, mandatoryChar }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    const player = room.players.find(p => p.id === playerId);
    if (!player) return callback?.({ success: false });
    player.maxOpen = maxOpen;
    player.mandatoryChar = mandatoryChar || null;
    addHistoryEvent(room, 'host_action', `Ведущий назначил ${player.name}: открыть ${maxOpen} хар-к${mandatoryChar ? `, обязательно: ${mandatoryChar}` : ''}`);
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('reveal_characteristic', ({ roomId, charKey }, callback) => {
    const room = rooms.get(roomId);
    if (!room) return callback?.({ success: false });
    const player = room.players.find(p => p.id === socket.id);
    if (!player) return callback?.({ success: false });
    if (player.maxOpen === 0) return callback?.({ success: false, error: 'Ведущий ещё не назначил вам открытия' });
    if (player.revealedChars.includes(charKey)) return callback?.({ success: false, error: 'Уже открыто' });
    if (player.openCount >= player.maxOpen) return callback?.({ success: false, error: 'Лимит открытий исчерпан' });
    if (player.mandatoryChar && !player.revealedChars.includes(player.mandatoryChar) && charKey !== player.mandatoryChar && player.openCount === 0) {
      return callback?.({ success: false, error: `Сначала нужно открыть обязательную: ${player.mandatoryChar}` });
    }
    player.revealedChars.push(charKey);
    player.openCount++;
    const charLabels = { profession: 'Профессия', health: 'Здоровье', hobby: 'Хобби', phobia: 'Фобия', character: 'Характер', extraInfo: 'Доп. сведения', baggage: 'Багаж', biology: 'Биология', specialAbility: 'Спец. возможность' };
    addHistoryEvent(room, 'reveal', `${player.name} открыл(а): ${charLabels[charKey] || charKey}`);
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('host_reveal_characteristic', ({ roomId, playerId, charKey }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    const player = room.players.find(p => p.id === playerId);
    if (!player || !player.card) return callback?.({ success: false });
    if (!player.revealedChars.includes(charKey)) {
      player.revealedChars.push(charKey);
      const charLabels = { profession: 'Профессия', health: 'Здоровье', hobby: 'Хобби', phobia: 'Фобия', character: 'Характер', extraInfo: 'Доп. сведения', baggage: 'Багаж', biology: 'Биология', specialAbility: 'Спец. возможность' };
      addHistoryEvent(room, 'host_reveal', `Ведущий раскрыл у ${player.name}: ${charLabels[charKey] || charKey}`);
    }
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('use_special_ability', ({ roomId, targetPlayerId, data }, callback) => {
    const room = rooms.get(roomId);
    if (!room) return callback?.({ success: false });
    const player = room.players.find(p => p.id === socket.id);
    if (!player || !player.card) return callback?.({ success: false });
    const ability = player.card.specialAbility;
    // Handle auto abilities
    if (ability.trigger === 'auto') {
      if (ability.id === 'sa2' || ability.id === 'sa13') {
        room.bunker.location = 'Бункер у моря — доступна рыбная ловля';
        addHistoryEvent(room, 'ability', `${player.name} активировал "${ability.title}" — бункер перемещён к морю!`);
      } else if (ability.id === 'sa3') {
        room.bunker.foodYears = (room.bunker.foodYears || 1) + 1;
        addHistoryEvent(room, 'ability', `${player.name} активировал "${ability.title}" — запасы еды +1 год!`);
      } else if (ability.id === 'sa7') {
        room.bunker.waterMonths = (room.bunker.waterMonths || 6) + 6;
        addHistoryEvent(room, 'ability', `${player.name} активировал "${ability.title}" — запасы воды +6 месяцев!`);
      } else if (ability.id === 'sa9') {
        room.bunker.broken = 'Все системы отремонтированы';
        addHistoryEvent(room, 'ability', `${player.name} активировал "${ability.title}" — бункер отремонтирован!`);
      } else if (ability.id === 'sa15') {
        addHistoryEvent(room, 'ability', `${player.name} активировал "${ability.title}" — радиосвязь с другим бункером!`);
      }
    } else {
      // Manual abilities
      if (ability.id === 'sa1' && targetPlayerId) {
        const target = room.players.find(p => p.id === targetPlayerId);
        if (target && player.card && target.card) {
          const tmp = player.card.health;
          player.card.health = target.card.health;
          target.card.health = tmp;
          addHistoryEvent(room, 'ability', `${player.name} обменялся(лась) здоровьем с ${target.name}!`);
        }
      } else if (ability.id === 'sa4' && targetPlayerId && data?.charKey) {
        const target = room.players.find(p => p.id === targetPlayerId);
        if (target && !target.revealedChars.includes(data.charKey)) {
          target.revealedChars.push(data.charKey);
          addHistoryEvent(room, 'ability', `${player.name} раскрыл(а) характеристику у ${target.name}!`);
        }
      } else if (ability.id === 'sa5') {
        player.isImmune = true;
        addHistoryEvent(room, 'ability', `${player.name} получил(а) иммунитет к следующему голосованию!`);
      } else if (ability.id === 'sa6' && targetPlayerId) {
        const target = room.players.find(p => p.id === targetPlayerId);
        if (target && player.card && target.card) {
          const tmp = player.card.profession;
          player.card.profession = target.card.profession;
          target.card.profession = tmp;
          addHistoryEvent(room, 'ability', `${player.name} обменялся(лась) профессией с ${target.name}!`);
        }
      } else if (ability.id === 'sa8') {
        player.doubleVote = true;
        addHistoryEvent(room, 'ability', `${player.name} получил(а) двойной голос!`);
      } else if (ability.id === 'sa10' && targetPlayerId) {
        const target = room.players.find(p => p.id === targetPlayerId);
        if (target) {
          target.cantVote = true;
          addHistoryEvent(room, 'ability', `${player.name} запретил(а) ${target.name} голосовать!`);
        }
      } else {
        addHistoryEvent(room, 'ability', `${player.name} использовал(а) способность "${ability.title}"`);
      }
    }
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('start_voting', ({ roomId }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    room.phase = 'voting';
    room.votes = {};
    room.votingTarget = null;
    room.players.forEach(p => { p.doubleVote = false; });
    addHistoryEvent(room, 'voting', 'Ведущий начал голосование!');
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('cast_vote', ({ roomId, targetId }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.phase !== 'voting') return callback?.({ success: false });
    const voter = room.players.find(p => p.id === socket.id);
    if (!voter || voter.isKicked || voter.cantVote) return callback?.({ success: false });
    room.votes[socket.id] = targetId;
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('end_voting', ({ roomId }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    // Count votes
    const voteCounts = {};
    Object.entries(room.votes).forEach(([voterId, targetId]) => {
      const voter = room.players.find(p => p.id === voterId);
      const weight = voter?.doubleVote ? 2 : 1;
      voteCounts[targetId] = (voteCounts[targetId] || 0) + weight;
    });
    // Find most voted
    let maxVotes = 0;
    let topTarget = null;
    Object.entries(voteCounts).forEach(([id, count]) => {
      if (count > maxVotes) { maxVotes = count; topTarget = id; }
    });
    room.votingTarget = topTarget;
    room.phase = 'playing';
    room.round++;
    room.players.forEach(p => { p.cantVote = false; p.doubleVote = false; });
    const target = room.players.find(p => p.id === topTarget);
    addHistoryEvent(room, 'vote_result', `Голосование завершено. Больше всего голосов: ${target?.name || 'никто'} (${maxVotes} голосов)`);
    callback?.({ success: true, votingTarget: topTarget, voteCounts });
    emitRoomUpdate(roomId);
  });

  socket.on('kick_player', ({ roomId, playerId }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    const player = room.players.find(p => p.id === playerId);
    if (!player) return callback?.({ success: false });
    player.isKicked = true;
    addHistoryEvent(room, 'kick', `${player.name} выбыл(а) из игры`);
    // Check alliance
    const alliedEffect = room.activeEffects.find(e => e.type === 'alliance' && (e.data.p1 === playerId || e.data.p2 === playerId));
    if (alliedEffect) {
      const alliedId = alliedEffect.data.p1 === playerId ? alliedEffect.data.p2 : alliedEffect.data.p1;
      const allied = room.players.find(p => p.id === alliedId);
      if (allied) {
        allied.isKicked = true;
        addHistoryEvent(room, 'kick', `${allied.name} выбыл(а) из-за союза с ${player.name}`);
      }
    }
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('undo_last_event', ({ roomId }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    if (room.history.length > 0) {
      const removed = room.history.pop();
      io.to(roomId).emit('event_undone', removed);
      emitRoomUpdate(roomId);
      callback?.({ success: true, removed });
    } else {
      callback?.({ success: false, error: 'История пуста' });
    }
  });

  socket.on('next_round', ({ roomId }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    room.round++;
    addHistoryEvent(room, 'round', `Раунд ${room.round} начался`);
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('reveal_bunker_info', ({ roomId, infoType }, callback) => {
    const room = rooms.get(roomId);
    if (!room || room.hostId !== socket.id) return callback?.({ success: false });
    if (!room.revealedBunkerInfo.includes(infoType)) {
      room.revealedBunkerInfo.push(infoType);
      addHistoryEvent(room, 'bunker_reveal', `Раскрыта информация о бункере: ${infoType}`);
    }
    callback?.({ success: true });
    emitRoomUpdate(roomId);
  });

  socket.on('get_room', ({ roomId }, callback) => {
    const room = rooms.get(roomId);
    callback?.({ success: !!room, room: room || null });
  });

  socket.on('disconnect', () => {
    const roomId = socket.data.roomId;
    if (!roomId) return;
    const room = rooms.get(roomId);
    if (!room) return;
    const player = room.players.find(p => p.id === socket.id);
    if (player) {
      addHistoryEvent(room, 'disconnect', `${player.name} отключился`);
      if (player.isHost && room.players.length > 1) {
        const newHost = room.players.find(p => p.id !== socket.id && !p.isKicked);
        if (newHost) { newHost.isHost = true; room.hostId = newHost.id; }
      }
      emitRoomUpdate(roomId);
    }
    console.log('Client disconnected:', socket.id);
  });
});

// Serve SPA for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`🔒 Bunker server running on port ${PORT}`);
});
