let ironCount = 0; // кол-во железа
let goldCount = 0; // кол-во золота
let diamondCount = 0; // кол-во алмазов
let moneyCount = 1000; // кол-во денег (немного для теста, потом можете убрать)

let ironCaveClickPower = 1; // сила клика в железной шахте
let goldenCaveClickPower = 0.5; // сила клика в золотой шахте
let diamondCaveClickPower = 0.1; // сила клика в алмазной шахте

let ironCaveUpgradePrice = 100; // цена улучшения железной шахты
let goldCaveUpgradePrice = 1200; // цена улучшения золотой шахты
let diamondCaveUpgradePrice = 10000; // цена улучшения алмазной шахты

let unlockedGoldCave = false; // открыта ли золотая шахта
let unlockedDiamondCave = false; // открыта ли алмазная шахта

// Функция для тестирования (можно вызывать через консоль: cheat())
function cheat() {
    ironCount += 10000000;
    goldCount += 10000000;
    diamondCount += 10000000;
    moneyCount += 10000000;
    updateInventory();
    updateAllButtons();
}

// Обновление всего интерфейса
function updateInventory() {
    document.getElementById("iron_count").innerHTML = Math.floor(ironCount * 10) / 10; // округляем до 1 знака
    document.getElementById("gold_count").innerHTML = Math.floor(goldCount * 10) / 10;
    document.getElementById("diamond_count").innerHTML = Math.floor(diamondCount * 10) / 10;
    document.getElementById("money_count").innerHTML = Math.floor(moneyCount);
    
    // Обновляем уровни шахт (силу клика)
    document.getElementById("iron_cave_level").innerHTML = ironCaveClickPower;
    document.getElementById("gold_cave_level").innerHTML = goldenCaveClickPower;
    document.getElementById("diamond_cave_level").innerHTML = diamondCaveClickPower;
}

// Обновление текста на кнопках
function updateAllButtons() {
    // Кнопка улучшения железной шахты
    document.getElementById("button_upgrade_iron").innerHTML = "Улучшить<br><small>" + ironCaveUpgradePrice + "💰</small>";
    
    // Кнопка золотой шахты (открыть/улучшить)
    if (unlockedGoldCave) {
        document.getElementById("button_upgrade_gold").innerHTML = "Улучшить<br><small>" + goldCaveUpgradePrice + "💰</small>";
    } else {
        document.getElementById("button_upgrade_gold").innerHTML = "Открыть<br><small>500 железа</small>";
    }
    
    // Кнопка алмазной шахты (открыть/улучшить)
    if (unlockedDiamondCave) {
        document.getElementById("button_upgrade_diamond").innerHTML = "Улучшить<br><small>" + diamondCaveUpgradePrice + "💰</small>";
    } else {
        document.getElementById("button_upgrade_diamond").innerHTML = "Открыть<br><small>2000 ж., 500 з.</small>";
    }
}

// ЖЕЛЕЗНАЯ ШАХТА
function ironCaveClick() {
    ironCount += ironCaveClickPower;
    updateInventory();
}

function ironCaveUpgrade() {
    if (moneyCount >= ironCaveUpgradePrice) {
        moneyCount -= ironCaveUpgradePrice;
        ironCaveClickPower += 1;
        ironCaveUpgradePrice = Math.round(ironCaveUpgradePrice * 1.5);
        updateInventory();
        updateAllButtons();
    }
}

function ironToMoney() {
    if (ironCount >= 10) {
        ironCount -= 10;
        moneyCount += 100;
        updateInventory();
    }
}

// ЗОЛОТАЯ ШАХТА
function goldCaveClick() {
    if (unlockedGoldCave) {
        goldCount += goldenCaveClickPower;
        updateInventory();
    }
}

function goldCaveUpgrade() {
    if (unlockedGoldCave) {
        // Режим улучшения
        if (moneyCount >= goldCaveUpgradePrice) {
            moneyCount -= goldCaveUpgradePrice;
            goldenCaveClickPower = Math.round((goldenCaveClickPower + 0.3) * 10) / 10;
            goldCaveUpgradePrice = Math.round(goldCaveUpgradePrice * 1.5);
            updateInventory();
            updateAllButtons();
        }
    } else {
        // Режим открытия
        if (ironCount >= 500) {
            ironCount -= 500;
            unlockedGoldCave = true;
            
            // Меняем изображение кнопки-шахтёра
            document.getElementById("gold_cave_image").src = "images/шахтёр.jpg";
            
            updateInventory();
            updateAllButtons();
        } else {
            alert("Недостаточно железа! Нужно 500 железа, чтобы открыть золотую шахту.");
        }
    }
}

function goldToMoney() {
    if (goldCount >= 10) {
        goldCount -= 10;
        moneyCount += 500;
        updateInventory();
    }
}

// АЛМАЗНАЯ ШАХТА
function diamondCaveClick() {
    if (unlockedDiamondCave) {
        diamondCount += diamondCaveClickPower;
        updateInventory();
    }
}

function diamondCaveUpgrade() {
    if (unlockedDiamondCave) {
        // Режим улучшения
        if (moneyCount >= diamondCaveUpgradePrice) {
            moneyCount -= diamondCaveUpgradePrice;
            diamondCaveClickPower = Math.round((diamondCaveClickPower + 0.1) * 10) / 10;
            diamondCaveUpgradePrice = Math.round(diamondCaveUpgradePrice * 1.5);
            updateInventory();
            updateAllButtons();
        }
    } else {
        // Режим открытия
        if (ironCount >= 2000 && goldCount >= 500) {
            ironCount -= 2000;
            goldCount -= 500;
            unlockedDiamondCave = true;
            
            // Меняем изображение кнопки-шахтёра
            document.getElementById("diamond_cave_image").src = "images/шахтёр.jpg";
            
            updateInventory();
            updateAllButtons();
        } else {
            alert("Недостаточно ресурсов! Нужно 2000 железа и 500 золота, чтобы открыть алмазную шахту.");
        }
    }
}

function diamondToMoney() {
    if (diamondCount >= 10) {
        diamondCount -= 10;
        moneyCount += 10000;
        updateInventory();
    }
}

// Инициализация при загрузке страницы
window.onload = function() {
    updateInventory();
    updateAllButtons();
};