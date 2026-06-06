// --- 1. 교과서 분류 기준 데이터 정의 ---
const COLOR_HEX = {
    red: '#ff4757',    // 빨간색
    yellow: '#ffa502', // 노란색
    blue: '#1e90ff',   // 파란색
    green: '#2ed573'   // 초록색
};

// SVG 도형 생성 도우미
function getShapeSVG(shape, colorKey) {
    const color = COLOR_HEX[colorKey];
    if (shape === 'circle') {
        return `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="${color}" stroke="rgba(255,255,255,0.2)" stroke-width="3"/></svg>`;
    } else if (shape === 'triangle') {
        return `<svg viewBox="0 0 100 100"><polygon points="50,15 85,80 15,80" fill="${color}" stroke="rgba(255,255,255,0.2)" stroke-width="3"/></svg>`;
    } else { // square
        return `<svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="8" fill="${color}" stroke="rgba(255,255,255,0.2)" stroke-width="3"/></svg>`;
    }
}

// 교과서 기준 목록
const CRITERIA = [
    {
        id: 'shape',
        name: '모양',
        bins: [
            { id: 'circle', name: '동그라미' },
            { id: 'triangle', name: '세모' },
            { id: 'square', name: '네모' }
        ],
        generateItems: (count) => {
            const items = [];
            const shapes = ['circle', 'triangle', 'square'];
            const colors = ['red', 'yellow', 'blue', 'green'];
            for (let i = 0; i < count; i++) {
                const s = shapes[i % shapes.length];
                const c = colors[Math.floor(Math.random() * colors.length)];
                items.push({
                    name: s === 'circle' ? '동그라미 블록' : (s === 'triangle' ? '세모 블록' : '네모 블록'),
                    visual: getShapeSVG(s, c),
                    type: 'svg',
                    targetBinId: s,
                    color: COLOR_HEX[c]
                });
            }
            return items;
        }
    },
    {
        id: 'color',
        name: '색깔',
        bins: [
            { id: 'red', name: '빨간색' },
            { id: 'yellow', name: '노란색' },
            { id: 'blue', name: '파란색' },
            { id: 'green', name: '초록색' }
        ],
        generateItems: (count) => {
            const items = [];
            const colors = ['red', 'yellow', 'blue', 'green'];
            const shapes = ['circle', 'triangle', 'square'];
            for (let i = 0; i < count; i++) {
                const c = colors[i % colors.length];
                const s = shapes[Math.floor(Math.random() * shapes.length)];
                const krColor = c === 'red' ? '빨간색' : (c === 'yellow' ? '노란색' : (c === 'blue' ? '파란색' : '초록색'));
                items.push({
                    name: `${krColor} 블록`,
                    visual: getShapeSVG(s, c),
                    type: 'svg',
                    targetBinId: c,
                    color: COLOR_HEX[c]
                });
            }
            return items;
        }
    },
    {
        id: 'size',
        name: '크기',
        bins: [
            { id: 'large', name: '큰 블록' },
            { id: 'small', name: '작은 블록' }
        ],
        generateItems: (count) => {
            const items = [];
            const sizes = ['large', 'small'];
            const shapes = ['circle', 'triangle', 'square'];
            const colors = ['red', 'yellow', 'blue', 'green'];
            for (let i = 0; i < count; i++) {
                const sz = sizes[i % sizes.length];
                const s = shapes[Math.floor(Math.random() * shapes.length)];
                const c = colors[Math.floor(Math.random() * colors.length)];
                items.push({
                    name: sz === 'large' ? '큰 블록' : '작은 블록',
                    visual: getShapeSVG(s, c),
                    type: 'svg',
                    targetBinId: sz,
                    size: sz,
                    color: COLOR_HEX[c]
                });
            }
            return items;
        }
    },
    {
        id: 'habitat',
        name: '동물이 사는 곳',
        bins: [
            { id: 'sky', name: '하늘' },
            { id: 'land', name: '땅' },
            { id: 'sea', name: '바다' }
        ],
        generateItems: (count) => {
            const animals = {
                sky: [
                    { emoji: '🦅', name: '독수리' }, { emoji: '🐦', name: '참새' },
                    { emoji: '🦋', name: '나비' }, { emoji: '🦉', name: '올빼미' }, { emoji: '🦇', name: '박쥐' }
                ],
                land: [
                    { emoji: '🦁', name: '사자' }, { emoji: '🐯', name: '호랑이' },
                    { emoji: '🐰', name: '토끼' }, { emoji: '🐕', name: '강아지' }, { emoji: '🐘', name: '코끼리' }
                ],
                sea: [
                    { emoji: '🐳', name: '고래' }, { emoji: '🦈', name: '상어' },
                    { emoji: '🐙', name: '문어' }, { emoji: '🦀', name: '게' }, { emoji: '🐟', name: '물고기' }
                ]
            };
            const items = [];
            const keys = ['sky', 'land', 'sea'];
            for (let i = 0; i < count; i++) {
                const key = keys[i % keys.length];
                const list = animals[key];
                const animal = list[Math.floor(Math.random() * list.length)];
                items.push({
                    name: animal.name,
                    visual: animal.emoji,
                    type: 'emoji',
                    targetBinId: key
                });
            }
            return items;
        }
    },
    {
        id: 'legs',
        name: '다리의 수',
        bins: [
            { id: 'legs_0', name: '다리 0개' },
            { id: 'legs_2', name: '다리 2개' },
            { id: 'legs_4', name: '다리 4개' }
        ],
        generateItems: (count) => {
            const legsGroup = {
                legs_0: [
                    { emoji: '🐳', name: '고래' }, { emoji: '🐍', name: '뱀' },
                    { emoji: '🐟', name: '물고기' }, { emoji: '🐬', name: '돌고래' }, { emoji: '🪱', name: '지렁이' }
                ],
                legs_2: [
                    { emoji: '🧑', name: '사람' }, { emoji: '🐦', name: '참새' },
                    { emoji: '🐔', name: '닭' }, { emoji: '🐧', name: '펭귄' }, { emoji: '🦆', name: '오리' }
                ],
                legs_4: [
                    { emoji: '🐶', name: '강아지' }, { emoji: '🐱', name: '고양이' },
                    { emoji: '🐘', name: '코끼리' }, { emoji: '🦁', name: '사자' },
                    { emoji: '🦓', name: '얼룩말' }, { emoji: '🦒', name: '기린' }
                ]
            };
            const items = [];
            const keys = ['legs_0', 'legs_2', 'legs_4'];
            for (let i = 0; i < count; i++) {
                const key = keys[i % keys.length];
                const list = legsGroup[key];
                const animal = list[Math.floor(Math.random() * list.length)];
                items.push({
                    name: animal.name,
                    visual: animal.emoji,
                    type: 'emoji',
                    targetBinId: key
                });
            }
            return items;
        }
    },
    {
        id: 'supply',
        name: '학용품 종류',
        bins: [
            { id: 'pencil', name: '연필 종류' },
            { id: 'ruler', name: '자 종류' },
            { id: 'notebook', name: '공책 종류' }
        ],
        generateItems: (count) => {
            const supplies = {
                pencil: [
                    { emoji: '✏️', name: '연필' }, { emoji: '🖍️', name: '색연필' }, { emoji: '🖊️', name: '볼펜' }
                ],
                ruler: [
                    { emoji: '📏', name: '직선자' }, { emoji: '📐', name: '삼각자' }
                ],
                notebook: [
                    { emoji: '📓', name: '공책' }, { emoji: '📔', name: '그림책' }, { emoji: '📚', name: '교과서' }
                ]
            };
            const items = [];
            const keys = ['pencil', 'ruler', 'notebook'];
            for (let i = 0; i < count; i++) {
                const key = keys[i % keys.length];
                const list = supplies[key];
                const supply = list[Math.floor(Math.random() * list.length)];
                items.push({
                    name: supply.name,
                    visual: supply.emoji,
                    type: 'emoji',
                    targetBinId: key
                });
            }
            return items;
        }
    }
];

// --- 2. Web Audio API 기반 긴박한 효과음 및 BGM 합성기 ---
class AudioController {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        
        // bg.mp3 오디오 객체 로드 및 설정
        this.bgm = new Audio('bg.mp3');
        this.bgm.loop = true;
        this.bgm.volume = 0.25; // 적절한 배경음량
    }
    
    init() {
        if (this.ctx) return;
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioContext();
    }
    
    startBgm() {
        this.init();
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
        
        // 음소거 상태 동기화
        this.bgm.muted = this.isMuted;
        
        this.bgm.play().catch(err => {
            console.log("배경음악 재생이 브라우저에 의해 차단되었습니다. 상호작용 후 자동 시작됩니다.", err);
        });
    }
    
    stopBgm() {
        this.bgm.pause();
        this.bgm.currentTime = 0;
    }
    
    toggleMute() {
        this.isMuted = !this.isMuted;
        this.bgm.muted = this.isMuted;
        return this.isMuted;
    }
    
    playSFX(type) {
        this.init();
        if (this.isMuted || !this.ctx) return;
        
        const now = this.ctx.currentTime;
        
        if (type === 'correct') {
            // 정답 효과음: 도(C5) -> 미(E5) 상승식 레트로 띵동
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
            
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(now);
            osc.stop(now + 0.3);
        } else if (type === 'wrong') {
            // 오답 효과음: 로우 피치 웅- 버저 소리
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.linearRampToValueAtTime(70, now + 0.22);
            
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(now);
            osc.stop(now + 0.25);
        } else if (type === 'victory') {
            // 게임 완료 팡파레 효과음
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc.type = 'square';
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
            osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
            osc.frequency.setValueAtTime(1046.50, now + 0.3); // C6
            
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
            
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            
            osc.start(now);
            osc.stop(now + 0.7);
        }
    }
}

const audioController = new AudioController();

// --- 3. 게임 엔진 및 상태 관리 ---
const STATE = {
    screen: 'lobby', // lobby, game, results
    numPlayers: 2,
    timeLimit: 60,
    timeRemaining: 60,
    players: [], // 플레이어 인스턴스 배열
    timerInterval: null,
    physicsInterval: null
};

// 플레이어 클래스
class Player {
    constructor(index) {
        this.index = index; // 0, 1, 2
        this.score = 0;
        this.combo = 0;
        this.criteriaCycle = [...CRITERIA].sort(() => Math.random() - 0.5); // 개인별 순서 섞기
        this.currentCriterionIdx = 0;
        this.floatingObjects = [];
        this.dom = {
            slot: null,
            score: null,
            combo: null,
            criterion: null,
            floatingArea: null,
            binsArea: null
        };
        
        // 포인터 드래그 추적용 변수
        this.activeDrags = {}; // pointerId -> { objInstance, startX, startY }
    }
    
    getCurrentCriterion() {
        return this.criteriaCycle[this.currentCriterionIdx];
    }
    
    initDOM(parentContainer) {
        const slotEl = document.createElement('div');
        slotEl.className = `player-slot p${this.index + 1}`;
        slotEl.innerHTML = `
            <div class="player-header">
                <span class="player-name">${this.index + 1}번 모둠</span>
                <div class="player-stats">
                    <span class="combo-box" id="p${this.index}-combo">0 콤보!</span>
                    <span class="score-box" id="p${this.index}-score">0점</span>
                </div>
            </div>
            <div class="criterion-bar" id="p${this.index}-criterion">
                분류 기준: <span class="criterion-highlight">모양</span>
            </div>
            <div class="floating-area" id="p${this.index}-floating"></div>
            <div class="bins-area" id="p${this.index}-bins"></div>
        `;
        
        parentContainer.appendChild(slotEl);
        
        this.dom.slot = slotEl;
        this.dom.score = slotEl.querySelector(`#p${this.index}-score`);
        this.dom.combo = slotEl.querySelector(`#p${this.index}-combo`);
        this.dom.criterion = slotEl.querySelector(`#p${this.index}-criterion`);
        this.dom.floatingArea = slotEl.querySelector(`#p${this.index}-floating`);
        this.dom.binsArea = slotEl.querySelector(`#p${this.index}-bins`);
    }
    
    loadRound() {
        // 기존 오브젝트 및 바구니 청소
        this.dom.floatingArea.innerHTML = '';
        this.dom.binsArea.innerHTML = '';
        this.floatingObjects = [];
        this.activeDrags = {};
        
        const criterion = this.getCurrentCriterion();
        
        // 상단 기준 정보 갱신
        this.dom.criterion.innerHTML = `분류 기준: <span class="criterion-highlight">${criterion.name}</span>`;
        
        // 하단 바구니 상자 배치
        criterion.bins.forEach(bin => {
            const binEl = document.createElement('div');
            binEl.className = 'bin';
            binEl.dataset.binId = bin.id;
            binEl.innerHTML = `<span class="bin-label">${bin.name}</span>`;
            this.dom.binsArea.appendChild(binEl);
        });
        
        // 상단 둥둥 블록 생성 (6개)
        const itemsData = criterion.generateItems(6);
        
        // 배치 충돌 방지용 패딩
        const areaWidth = this.dom.floatingArea.clientWidth || 300;
        const areaHeight = this.dom.floatingArea.clientHeight || 400;
        
        itemsData.forEach((item, idx) => {
            const size = item.size || 'normal';
            const sizePx = size === 'large' ? 88 : (size === 'small' ? 58 : 72);
            
            // 겹치지 않도록 시작점 조절
            const x = Math.max(10, Math.min(areaWidth - sizePx - 10, (idx % 3) * (areaWidth / 3) + Math.random() * 20));
            const y = Math.max(10, Math.min(areaHeight - sizePx - 10, Math.floor(idx / 3) * (areaHeight / 3) + Math.random() * 20));
            
            // 객체 정보 생성
            const obj = {
                id: `p${this.index}-obj-${idx}-${Math.random().toString(36).substr(2, 5)}`,
                name: item.name,
                visual: item.visual,
                type: item.type,
                targetBinId: item.targetBinId,
                size: size,
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 1.5, // 둥둥 속도
                vy: (Math.random() - 0.5) * 1.5,
                width: sizePx,
                height: sizePx,
                el: null
            };
            
            // DOM 엘리먼트 생성
            const objEl = document.createElement('div');
            objEl.className = `draggable-object ${size === 'large' ? 'obj-large' : (size === 'small' ? 'obj-small' : '')}`;
            objEl.dataset.id = obj.id;
            objEl.style.left = `${obj.x}px`;
            objEl.style.top = `${obj.y}px`;
            
            if (obj.type === 'emoji') {
                objEl.innerHTML = `<span>${obj.visual}</span>`;
            } else {
                objEl.innerHTML = obj.visual;
            }
            
            this.dom.floatingArea.appendChild(objEl);
            obj.el = objEl;
            
            // 멀티터치 완벽 드래그 엔진 이벤트 등록
            this.bindDragEvents(obj);
            
            this.floatingObjects.push(obj);
        });
    }
    
    bindDragEvents(obj) {
        const el = obj.el;
        
        el.addEventListener('pointerdown', (e) => {
            if (STATE.screen !== 'game') return;
            e.preventDefault();
            
            // 포인터 캡처 설정 (요소 영역을 벗어나도 드래그 유지)
            el.setPointerCapture(e.pointerId);
            el.classList.add('dragging');
            
            // 터치 시작점 좌표와 오브젝트의 좌상단 오프셋 계산
            const rect = this.dom.floatingArea.getBoundingClientRect();
            const pointerX = e.clientX - rect.left;
            const pointerY = e.clientY - rect.top;
            
            this.activeDrags[e.pointerId] = {
                obj: obj,
                offsetX: pointerX - obj.x,
                offsetY: pointerY - obj.y
            };
            
            // 효과음 가볍게 틱틱 재생
            if (audioController.ctx && audioController.ctx.state === 'suspended') {
                audioController.ctx.resume();
            }
        });
        
        el.addEventListener('pointermove', (e) => {
            const drag = this.activeDrags[e.pointerId];
            if (!drag) return;
            e.preventDefault();
            
            const rect = this.dom.floatingArea.getBoundingClientRect();
            const pointerX = e.clientX - rect.left;
            const pointerY = e.clientY - rect.top;
            
            // 새 좌표 갱신 (physics 루프에서 수동 조절 차단하기 위해 실시간 좌표 주입)
            drag.obj.x = pointerX - drag.offsetX;
            drag.obj.y = pointerY - drag.offsetY;
            
            el.style.left = `${drag.obj.x}px`;
            el.style.top = `${drag.obj.y}px`;
            
            // 칠판 위에서 다른 상자 위에 떠있는지 실시간 체크 (elementFromPoint 사용)
            // 드래그 중인 자신이 감지되지 않도록 임시로 이벤트 무시
            el.style.pointerEvents = 'none';
            const hoveredEl = document.elementFromPoint(e.clientX, e.clientY);
            el.style.pointerEvents = 'auto';
            
            // 바구니들 호버 스타일 리셋
            this.dom.binsArea.querySelectorAll('.bin').forEach(bin => bin.classList.remove('hovered'));
            
            if (hoveredEl) {
                const binEl = hoveredEl.closest('.bin');
                // 이 플레이어 영역의 바구니인 경우에만 불이 켜지게 함
                if (binEl && this.dom.binsArea.contains(binEl)) {
                    binEl.classList.add('hovered');
                }
            }
        });
        
        const endDrag = (e) => {
            const drag = this.activeDrags[e.pointerId];
            if (!drag) return;
            e.preventDefault();
            
            el.releasePointerCapture(e.pointerId);
            el.classList.remove('dragging');
            
            delete this.activeDrags[e.pointerId];
            
            // 호버 스타일 제거
            this.dom.binsArea.querySelectorAll('.bin').forEach(bin => bin.classList.remove('hovered'));
            
            // 최종 드롭 위치의 바구니 검색
            el.style.pointerEvents = 'none';
            const dropEl = document.elementFromPoint(e.clientX, e.clientY);
            el.style.pointerEvents = 'auto';
            
            let targetBin = null;
            if (dropEl) {
                targetBin = dropEl.closest('.bin');
            }
            
            // 이 플레이어 영역의 바구니에 정상 드롭되었는지 확인
            if (targetBin && this.dom.binsArea.contains(targetBin)) {
                const droppedBinId = targetBin.dataset.binId;
                this.checkAnswer(drag.obj, droppedBinId, targetBin, e.clientX, e.clientY);
            } else {
                // 바구니 밖으로 던진 경우: 튕기며 원래 부유 영역 내부 중앙으로 리턴
                this.bounceToCenter(drag.obj);
            }
        };
        
        el.addEventListener('pointerup', endDrag);
        el.addEventListener('pointercancel', endDrag);
    }
    
    bounceToCenter(obj) {
        const areaWidth = this.dom.floatingArea.clientWidth || 300;
        const areaHeight = this.dom.floatingArea.clientHeight || 400;
        
        obj.x = areaWidth / 2 - obj.width / 2;
        obj.y = areaHeight / 2 - obj.height / 2;
        obj.vx = (Math.random() - 0.5) * 2;
        obj.vy = (Math.random() - 0.5) * 2;
        
        obj.el.style.left = `${obj.x}px`;
        obj.el.style.top = `${obj.y}px`;
    }
    
    checkAnswer(obj, binId, binEl, screenX, screenY) {
        const isCorrect = (obj.targetBinId === binId);
        
        // 점수 플로팅 피드백 요소 생성
        const feedback = document.createElement('div');
        feedback.className = `points-feedback ${isCorrect ? 'plus' : 'minus'}`;
        
        // 플로팅 좌표를 드래그한 포인터 위치 주변에 띄우기
        feedback.style.left = `${screenX - 20}px`;
        feedback.style.top = `${screenY - 30}px`;
        feedback.style.position = 'fixed';
        
        if (isCorrect) {
            // 점수 계산 (3콤보 이상 시 보너스 +5점 제공)
            this.combo++;
            const hasComboBonus = this.combo >= 3;
            const pointsGained = 10 + (hasComboBonus ? 5 : 0);
            this.score += pointsGained;
            
            feedback.innerHTML = `+${pointsGained}${hasComboBonus ? ' (콤보!)' : ''}`;
            
            // 효과음 재생
            audioController.playSFX('correct');
            
            // 바구니 팡 팝업 애니메이션
            binEl.classList.add('correct-animation');
            setTimeout(() => binEl.classList.remove('correct-animation'), 300);
            
            // 오브젝트 엘리먼트 제거 및 리스트 탈퇴
            if (obj.el && obj.el.parentNode) {
                obj.el.parentNode.removeChild(obj.el);
            }
            this.floatingObjects = this.floatingObjects.filter(item => item.id !== obj.id);
            
            // 콤보 갱신
            if (this.combo >= 2) {
                this.dom.combo.textContent = `${this.combo} 콤보! 🔥`;
                this.dom.combo.classList.add('active');
            }
            
            // 모든 오브젝트 소진 시 다음 단계로 독립적 이동!
            if (this.floatingObjects.length === 0) {
                this.triggerNextRound();
            }
            
        } else {
            // 감점 (-5)
            this.score = Math.max(0, this.score - 5);
            this.combo = 0;
            
            feedback.innerHTML = `-5`;
            
            // 콤보 숨기기
            this.dom.combo.classList.remove('active');
            
            // 효과음 재생
            audioController.playSFX('wrong');
            
            // 오답 흔들림(shake) 애니메이션
            binEl.classList.add('shake-animation');
            setTimeout(() => binEl.classList.remove('shake-animation'), 400);
            
            // 틀린 오브젝트는 튕겨서 가운데로 복귀
            this.bounceToCenter(obj);
        }
        
        document.body.appendChild(feedback);
        setTimeout(() => {
            if (feedback.parentNode) {
                feedback.parentNode.removeChild(feedback); // 안전하게 제거
            }
        }, 800);
        
        // 점수 텍스트 리프레시
        this.dom.score.textContent = `${this.score}점`;
    }
    
    triggerNextRound() {
        // 성공 이펙트 슬롯 오버레이 띄우기
        const levelUpOverlay = document.createElement('div');
        levelUpOverlay.style.position = 'absolute';
        levelUpOverlay.style.top = '0';
        levelUpOverlay.style.left = '0';
        levelUpOverlay.style.width = '100%';
        levelUpOverlay.style.height = '100%';
        levelUpOverlay.style.background = 'rgba(0,0,0,0.5)';
        levelUpOverlay.style.color = '#ffd200';
        levelUpOverlay.style.fontSize = '2.5rem';
        levelUpOverlay.style.fontWeight = '800';
        levelUpOverlay.style.display = 'flex';
        levelUpOverlay.style.justifyContent = 'center';
        levelUpOverlay.style.alignItems = 'center';
        levelUpOverlay.style.zIndex = '500';
        levelUpOverlay.style.borderRadius = '24px';
        levelUpOverlay.style.animation = 'pop-sparkle 0.5s ease-out';
        levelUpOverlay.innerHTML = '✨ 성공! 다음 단계! ✨';
        
        this.dom.slot.appendChild(levelUpOverlay);
        
        setTimeout(() => {
            if (levelUpOverlay.parentNode) {
                levelUpOverlay.parentNode.removeChild(levelUpOverlay);
            }
            
            // 기준 순환 전진
            this.currentCriterionIdx = (this.currentCriterionIdx + 1) % this.criteriaCycle.length;
            this.loadRound();
        }, 1000);
    }
    
    updatePhysics() {
        const areaWidth = this.dom.floatingArea.clientWidth || 300;
        const areaHeight = this.dom.floatingArea.clientHeight || 400;
        
        this.floatingObjects.forEach(obj => {
            // 드래그 중인 것들은 강제로 위치 지정되므로 물리 연산 패스
            const isBeingDragged = Object.values(this.activeDrags).some(drag => drag.obj.id === obj.id);
            if (isBeingDragged) return;
            
            // 위치 업데이트
            obj.x += obj.vx;
            obj.y += obj.vy;
            
            // 경계 충돌 처리 (반사)
            if (obj.x <= 0) {
                obj.vx = Math.abs(obj.vx);
                obj.x = 0;
            } else if (obj.x >= areaWidth - obj.width) {
                obj.vx = -Math.abs(obj.vx);
                obj.x = areaWidth - obj.width;
            }
            
            if (obj.y <= 0) {
                obj.vy = Math.abs(obj.vy);
                obj.y = 0;
            } else if (obj.y >= areaHeight - obj.height) {
                obj.vy = -Math.abs(obj.vy);
                obj.y = areaHeight - obj.height;
            }
            
            // DOM 좌표 반영
            if (obj.el) {
                obj.el.style.left = `${obj.x}px`;
                obj.el.style.top = `${obj.y}px`;
            }
        });
    }
}

// --- 4. 폭죽(Confetti) 축하 효과 엔진 ---
class ConfettiEffect {
    constructor() {
        this.canvas = document.getElementById('confetti-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.active = false;
        this.colors = ['#ff5e7e', '#268aff', '#2ed573', '#ffd200', '#ff9f00', '#a855f7'];
        
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    start() {
        this.resizeCanvas();
        this.active = true;
        this.particles = [];
        for (let i = 0; i < 150; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height - this.canvas.height,
                r: Math.random() * 6 + 4,
                d: Math.random() * this.canvas.height,
                color: this.colors[Math.floor(Math.random() * this.colors.length)],
                tilt: Math.random() * 10 - 5,
                tiltAngleIncremental: Math.random() * 0.07 + 0.02,
                tiltAngle: 0
            });
        }
        this.animate();
    }
    
    stop() {
        this.active = false;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    animate() {
        if (!this.active) return;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        let remaining = false;
        this.particles.forEach(p => {
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.x += Math.sin(p.tiltAngle);
            p.tilt = Math.sin(p.tiltAngle - p.r / 2) * 15;
            
            if (p.y < this.canvas.height) {
                remaining = true;
            } else {
                // 바닥 치면 재생성
                p.y = -20;
                p.x = Math.random() * this.canvas.width;
            }
            
            this.ctx.beginPath();
            this.ctx.lineWidth = p.r;
            this.ctx.strokeStyle = p.color;
            this.ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
            this.ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
            this.ctx.stroke();
        });
        
        if (remaining && this.active) {
            requestAnimationFrame(() => this.animate());
        }
    }
}

const confetti = new ConfettiEffect();

// --- 5. UI 초기화 및 화면 흐름 매핑 ---
document.addEventListener('DOMContentLoaded', () => {
    const screens = {
        lobby: document.getElementById('lobby-screen'),
        game: document.getElementById('game-screen'),
        results: document.getElementById('results-screen')
    };
    
    const arenaEl = document.getElementById('battle-arena');
    const timerEl = document.getElementById('global-timer');
    const lobbyAudioToggle = document.getElementById('lobby-audio-toggle');
    const gameAudioToggle = document.getElementById('game-audio-toggle');
    
    // 오디오 토글 상태 일치 동기화
    function syncAudioUI() {
        const isMuted = audioController.isMuted;
        
        [lobbyAudioToggle, gameAudioToggle].forEach(btn => {
            if (isMuted) {
                btn.classList.add('muted');
                btn.querySelector('.icon').textContent = '🔇';
                const textEl = btn.querySelector('.text');
                if (textEl) textEl.textContent = '음악 꺼짐';
            } else {
                btn.classList.remove('muted');
                btn.querySelector('.icon').textContent = '🔊';
                const textEl = btn.querySelector('.text');
                if (textEl) textEl.textContent = '음악 켜짐';
            }
        });
    }
    
    // 로비 토글 이벤트 등록
    document.querySelectorAll('.toggle-buttons').forEach(group => {
        group.addEventListener('click', (e) => {
            const btn = e.target.closest('.toggle-btn');
            if (!btn) return;
            
            group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const value = parseInt(btn.dataset.value);
            if (group.id === 'player-count-select') {
                STATE.numPlayers = value;
            } else if (group.id === 'game-time-select') {
                STATE.timeLimit = value;
            }
        });
    });
    
    // 오디오 버튼 바인딩
    [lobbyAudioToggle, gameAudioToggle].forEach(btn => {
        btn.addEventListener('click', () => {
            audioController.init();
            const muted = audioController.toggleMute();
            syncAudioUI();
            
            // 음악 재생 중인 상태였다면 재가동
            if (!muted && STATE.screen === 'game') {
                audioController.startBgm();
            }
        });
    });
    
    // 게임 시작 버튼
    document.getElementById('start-game-btn').addEventListener('click', () => {
        audioController.init();
        if (!audioController.isMuted) {
            audioController.startBgm();
        }
        
        transitionTo('game');
    });
    
    // 로비로 홈버튼
    document.getElementById('lobby-back-btn').addEventListener('click', () => {
        audioController.stopBgm();
        transitionTo('lobby');
    });
    
    // 다시 하기 버튼
    document.getElementById('restart-game-btn').addEventListener('click', () => {
        confetti.stop();
        audioController.init();
        if (!audioController.isMuted) {
            audioController.startBgm();
        }
        transitionTo('game');
    });
    
    // 화면 전환 함수
    function transitionTo(screenName) {
        STATE.screen = screenName;
        
        // 전체 화면 숨김 후 활성화
        Object.keys(screens).forEach(key => {
            screens[key].classList.remove('active');
        });
        screens[screenName].classList.add('active');
        
        if (screenName === 'lobby') {
            clearInterval(STATE.timerInterval);
            cancelAnimationFrame(STATE.physicsInterval);
            arenaEl.innerHTML = '';
        } else if (screenName === 'game') {
            setupGame();
        } else if (screenName === 'results') {
            clearInterval(STATE.timerInterval);
            cancelAnimationFrame(STATE.physicsInterval);
            audioController.stopBgm();
            setupResults();
        }
    }
    
    // 인게임 세팅
    function setupGame() {
        arenaEl.innerHTML = '';
        STATE.players = [];
        STATE.timeRemaining = STATE.timeLimit;
        timerEl.textContent = STATE.timeRemaining;
        
        // 선택 인원수에 맞춰 플레이어 인스턴스 생성
        for (let i = 0; i < STATE.numPlayers; i++) {
            const player = new Player(i);
            player.initDOM(arenaEl);
            player.loadRound();
            STATE.players.push(player);
        }
        
        // 3인용일 경우 레이아웃 비율 조정 (2인: 50% / 3인: 33.3%)
        const slots = document.querySelectorAll('.player-slot');
        slots.forEach(slot => {
            slot.style.flex = `1 1 ${100 / STATE.numPlayers}%`;
        });
        
        // 타이머 간격 작동 (1초 주기)
        clearInterval(STATE.timerInterval);
        STATE.timerInterval = setInterval(() => {
            STATE.timeRemaining--;
            timerEl.textContent = STATE.timeRemaining;
            
            if (STATE.timeRemaining <= 0) {
                transitionTo('results');
            }
        }, 1000);
        
        // 둥둥 물리 루프
        function physicsTick() {
            if (STATE.screen !== 'game') return;
            
            STATE.players.forEach(player => player.updatePhysics());
            STATE.physicsInterval = requestAnimationFrame(physicsTick);
        }
        
        physicsTick();
        syncAudioUI();
    }
    
    // 결과 처리 세팅
    function setupResults() {
        audioController.playSFX('victory');
        
        const winnerAnnounceEl = document.getElementById('winner-announcement');
        const leaderboardEl = document.getElementById('leaderboard');
        
        leaderboardEl.innerHTML = '';
        confetti.start();
        
        // 플레이어 등수 순위 매기기
        const sorted = [...STATE.players].sort((a, b) => b.score - a.score);
        const maxScore = sorted[0].score;
        
        // 무승부 판정 체크
        const isTie = sorted.length > 1 && sorted.every(p => p.score === maxScore);
        
        if (isTie) {
            winnerAnnounceEl.innerHTML = `
                <div class="winner-announce-text">🤝 모든 모둠이 동점입니다! 무승부! 🤝</div>
                <div class="winner-subtext">모두 훌륭하게 분류를 완수했어요!</div>
            `;
        } else {
            const winnerNum = sorted[0].index + 1;
            winnerAnnounceEl.innerHTML = `
                <div class="winner-announce-text">🏆 축하합니다! ${winnerNum}번 모둠 승리! 🏆</div>
                <div class="winner-subtext">정말 빠른 속도로 정확하게 분류했습니다!</div>
            `;
        }
        
        // 점수판 구성
        STATE.players.forEach(p => {
            const isWinner = !isTie && p.score === maxScore;
            
            // 순위 계산 (동점 순위 대응)
            const rank = sorted.findIndex(item => item.score === p.score) + 1;
            
            const card = document.createElement('div');
            card.className = `score-card p${p.index + 1}-card glass ${isWinner ? 'winner-card' : ''}`;
            card.innerHTML = `
                <div class="card-rank">${rank}등</div>
                <div class="card-name">${p.index + 1}번 모둠</div>
                <div class="card-score">${p.score}점</div>
            `;
            leaderboardEl.appendChild(card);
        });
    }
});
