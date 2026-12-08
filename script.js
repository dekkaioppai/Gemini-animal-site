// 動物データ（犬、猫、ウサギ、ライオン、ゾウの5種類）
const animals = [
    {
        id: 1,
        name: "イヌ",
        category: "pet",
        categoryName: "ペット",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80",
        description: "古くから人間のパートナーとして暮らしてきた動物です。非常に賢く、忠実な性格をしています。",
        feature: "優れた嗅覚と聴覚を持ち、感情表現が豊かで人間とのコミュニケーションが得意です。"
    },
    {
        id: 2,
        name: "ネコ",
        category: "pet",
        categoryName: "ペット",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80",
        description: "自由気ままで独立心が強い人気のペットです。しなやかな体と優れたバランス感覚を持っています。",
        feature: "高いところが好きで、夜行性の名残りから暗い場所でもよく目が見えます。"
    },
    {
        id: 3,
        name: "ウサギ",
        category: "pet",
        categoryName: "ペット",
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80",
        description: "長い耳とフワフワした毛並みが特徴の可愛らしい小動物です。草食性でのんびりした性格をしています。",
        feature: "警戒心が強く、足音やわずかな物音を大きな耳で素早くキャッチします。"
    },
    {
        id: 4,
        name: "ライオン",
        category: "wild",
        categoryName: "野生の動物",
        image: "https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&w=600&q=80",
        description: "「百獣の王」と呼ばれるネコ科の大型肉食獣です。アフリカのサバンナなどに生息しています。",
        feature: "「プライド」と呼ばれる群れを作り、主にメスが協力して狩りを行います。オスは立派なたてがみが特徴です。"
    },
    {
        id: 5,
        name: "ゾウ",
        category: "wild",
        categoryName: "野生の動物",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80",
        description: "地上最大の陸上哺乳類です。長い鼻と大きな耳、立派な牙を持っています。",
        feature: "非常に知能が高く、仲間同士で助け合う社会性を持っています。鼻を使って水を飲んだり物を掴んだりします。"
    }
];

// DOM要素の取得
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const animalGrid = document.getElementById('animal-grid');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');
const toListBtn = document.getElementById('to-list-btn');
const backToListBtn = document.getElementById('back-to-list-btn');
const detailContainer = document.getElementById('detail-container');

// ページ切り替え関数
function switchPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active-page');
    });
    
    if (pageId === 'home') {
        document.getElementById('home-page').classList.add('active-page');
    } else if (pageId === 'list') {
        document.getElementById('list-page').classList.add('active-page');
        renderAnimalList(animals); // 一覧を初期表示
    } else if (pageId === 'detail') {
        document.getElementById('detail-page').classList.add('active-page');
    }

    // ナビゲーションのアクティブ状態更新
    navLinks.forEach(link => {
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    window.scrollTo(0, 0);
}

// ナビゲーションクリックイベント
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = link.dataset.page;
        switchPage(targetPage);
    });
});

// トップページのボタンから一覧へ移動
toListBtn.addEventListener('click', () => {
    switchPage('list');
});

// 一覧に戻るボタン
backToListBtn.addEventListener('click', () => {
    switchPage('list');
});

// 動物一覧カードを描画する関数
function renderAnimalList(listToRender) {
    animalGrid.innerHTML = '';

    if (listToRender.length === 0) {
        animalGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #777;">該当する動物が見つかりませんでした。</p>';
        return;
    }

    listToRender.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card';
        card.innerHTML = `
            <img src="${animal.image}" alt="${animal.name}">
            <div class="animal-card-content">
                <span class="badge">${animal.categoryName}</span>
                <h3>${animal.name}</h3>
                <p>${animal.description.substring(0, 35)}...</p>
            </div>
        `;

        // カードクリックで詳細ページへ移動
        card.addEventListener('click', () => {
            showAnimalDetail(animal.id);
        });

        animalGrid.appendChild(card);
    });
}

// 詳細ページを表示する関数
function showAnimalDetail(id) {
    const animal = animals.find(a => a.id === id);
    if (!animal) return;

    detailContainer.innerHTML = `
        <img src="${animal.image}" alt="${animal.name}" class="detail-image">
        <div class="detail-info">
            <span class="badge">${animal.categoryName}</span>
            <h2>${animal.name}</h2>
            <div class="detail-section-title">【特徴・生態】</div>
            <p>${animal.description}</p>
            <div class="detail-section-title">【詳しいポイント】</div>
            <p>${animal.feature}</p>
        </div>
    `;

    switchPage('detail');
}

// 検索・絞り込みの状態管理
let currentCategory = 'all';
let currentSearchQuery = '';

function filterAnimals() {
    let filtered = animals;

    // カテゴリー絞り込み
    if (currentCategory !== 'all') {
        filtered = filtered.filter(animal => animal.category === currentCategory);
    }

    // 名前検索
    if (currentSearchQuery.trim() !== '') {
        const query = currentSearchQuery.toLowerCase();
        filtered = filtered.filter(animal => animal.name.toLowerCase().includes(query));
    }

    renderAnimalList(filtered);
}

// 検索バーの入力イベント
searchInput.addEventListener('input', (e) => {
    currentSearchQuery = e.target.value;
    filterAnimals();
});

// カテゴリーボタンのクリックイベント
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterButtons.reverse && filterButtons.forEach(b => b.classList.remove('active'));
        // ボタンのアクティブ切り替え
        filterButtons.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        currentCategory = e.target.dataset.category;
        filterAnimals();
    });
});