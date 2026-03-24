/**
 * 占卜結果資料（集中整理區）
 * 若要修改為其他主題，只需更改下方的陣列內容即可。
 */
const fortunesData = [
    {
        name: "大吉 (Great Blessing)",
        work: "事業如日中天，升職加薪指日可待！",
        study: "過目不忘，考試如有神助，輕鬆過關。",
        love: "桃花朵朵開，命中注定的那個人即將出現。",
        wealth: "財星高照，投資理財順風順水。",
        conclusion: "🌟 幸運女神正在對你微笑，大膽去做吧！"
    },
    {
        name: "中吉 (Middle Blessing)",
        work: "工作平穩發展，努力會被上司看見。",
        study: "穩扎穩打，付出和收穫成正比，繼續保持。",
        love: "感情升溫中，多點溝通能讓彼此更靠近。",
        wealth: "小有偏財，可以買張彩券試試手氣。",
        conclusion: "✨ 穩步向前的每一天，都是幸運的累積。"
    },
    {
        name: "小吉 (Small Blessing)",
        work: "遇到小挫折但能安然度過，當作經驗累積。",
        study: "需要多花點心思在弱科上，會有意想不到的突破。",
        love: "平淡是福，享受當下的寧靜與陪伴。",
        wealth: "收支平衡，守財為上，不宜高風險投資。",
        conclusion: "🍀 享受平凡日子裡的小確幸吧！"
    },
    {
        name: "吉 (Blessing)",
        work: "新的機會正在醞釀，請保持敏銳的觀察力。",
        study: "找到新的學習方法，事半功倍。",
        love: "適合主動出擊，也許會有意外的浪漫驚喜。",
        wealth: "正財穩定，穩穩賺進每一分錢。",
        conclusion: "🌞 陽光普照，今天是個不錯的日子。"
    },
    {
        name: "末吉 (Ending Blessing)",
        work: "任務繁重，請注意時間管理，別累壞了。",
        study: "進度有點落後，是時候收心專注了。",
        love: "容易產生小摩擦，各退一步海闊天空。",
        wealth: "避免衝動購物，小心荷包失血。",
        conclusion: "🐢 慢慢來比較快，深呼吸再出發。"
    },
    {
        name: "平 (Normal)",
        work: "按部就班的一天，沒有驚喜也沒有驚嚇。",
        study: "學習狀況持平，保持平常心即可。",
        love: "感情狀態沒有太大變化，順其自然。",
        wealth: "財運平平，適合做點保守的理財規劃。",
        conclusion: "🍵 喝口茶，享受平凡寧靜的一天。"
    },
    {
        name: "凶 (Bad Fortune)",
        work: "注意職場小人，盡量低調行事。",
        study: "注意力不集中，建議換個環境讀書。",
        love: "容易因為誤會而爭吵，請保持冷靜。",
        wealth: "破財危機，出門在外看緊錢包。",
        conclusion: "☁️ 烏雲總會散去，小心謹慎保平安。"
    },
    {
        name: "大凶 (Great Bad Fortune)",
        work: "諸事不順，重大決策建議延後再議。",
        study: "學習遇到瓶頸，不要勉強，先休息一下。",
        love: "感情面臨考驗，需要更多的包容與耐心。",
        wealth: "切忌投資借貸，以防血本無歸。",
        conclusion: "🌧️ 蹲得越低跳得越高，把今天當作修練吧！"
    },
    {
        name: "桃花星動 (Love Star)",
        work: "人際關係良好，貴人相助，事半功倍。",
        study: "適合與同學組隊討論，會有激盪出好靈感。",
        love: "魅力四射！出門記得打扮，隨時散發光芒。",
        wealth: "在交際應酬上可能會有些花費，但值得。",
        conclusion: "🌸 今天你就是全場焦點，盡情散發魅力！"
    },
    {
        name: "財神點名 (Wealth Star)",
        work: "出色的表現有機會獲得額外獎金。",
        study: "投資在買書或課程上的錢，將會帶來巨大回報。",
        love: "收到伴侶的驚喜小禮物，或是有人請客吃飯。",
        wealth: "財運爆棚！也許會在舊外套口袋找到鈔票！",
        conclusion: "💰 財神爺在你家門口徘徊，快開門！"
    }
];

// 取得 DOM 元素
const triggerArea = document.getElementById('fortune-trigger');
const crystalBall = document.querySelector('.crystal-ball');
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const resultArea = document.getElementById('result-area');

// 結果文字對應的 DOM 元素
const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultWealth = document.getElementById('result-wealth');
const resultConclusion = document.getElementById('result-conclusion');

// 綁定事件
drawBtn.addEventListener('click', startFortuneTelling);
crystalBall.addEventListener('click', startFortuneTelling);
redrawBtn.addEventListener('click', resetFortuneTelling);

// 開始占卜流程
function startFortuneTelling() {
    // 增加震動特效
    crystalBall.classList.add('shake');
    
    // 禁用按鈕，防止重複點擊
    drawBtn.disabled = true;
    crystalBall.style.pointerEvents = 'none';
    
    // 改變按鈕文字
    drawBtn.textContent = '🔮 占卜中...';

    // 模擬占卜時間 (800毫秒) 後顯示結果
    setTimeout(() => {
        showResult();
    }, 800);
}

// 顯示占卜結果
function showResult() {
    // 隨機抽取一個結果
    const randomIndex = Math.floor(Math.random() * fortunesData.length);
    const result = fortunesData[randomIndex];

    // 更新 DOM 內容
    resultTitle.textContent = result.name;
    resultWork.textContent = result.work;
    resultStudy.textContent = result.study;
    resultLove.textContent = result.love;
    resultWealth.textContent = result.wealth;
    resultConclusion.textContent = result.conclusion;

    // 隱藏觸發區，顯示結果區
    triggerArea.classList.add('hidden');
    resultArea.classList.remove('hidden');

    // 清除特效狀態，為下次準備
    crystalBall.classList.remove('shake');
}

// 重新占卜（重置UI）
function resetFortuneTelling() {
    // 恢復按鈕狀態
    drawBtn.disabled = false;
    crystalBall.style.pointerEvents = 'auto';
    drawBtn.textContent = '開始占卜';

    // 隱藏結果區，顯示觸發區
    resultArea.classList.add('hidden');
    triggerArea.classList.remove('hidden');
}
