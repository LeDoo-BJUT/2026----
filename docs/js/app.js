
        // --- 初始互动节点模拟数据 (关键历史事件) ---
        const DEFAULT_NODES = [
            { id: '1', name: '瑞金出发', lat: 25.8856, lng: 116.0271, time: '1934-10-10', description: '中央红军主力离开中央苏区，开始漫长而艰险的长征。', image: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80&w=400', stage: '战略转移' },
            { id: '2', name: '血战湘江', lat: 25.8453, lng: 111.1643, time: '1934-11-27', description: '突破国民党军第四道封锁线，红军经历长征出发以来最惨烈的战斗。', image: 'https://images.unsplash.com/photo-1580974852861-c381510bc98a?auto=format&fit=crop&q=80&w=400', stage: '战略转移' },
            { id: '3', name: '遵义会议', lat: 27.6868, lng: 106.9273, time: '1935-01-15', description: '确立了毛泽东在党中央和红军的领导地位，在极其危急的关头挽救了党，挽救了红军。', image: 'https://images.unsplash.com/photo-1601058268499-e52658b8ebf8?auto=format&fit=crop&q=80&w=400', stage: '历史转折' },
            { id: '4-1', name: '一渡赤水 (土城)', lat: 28.4000, lng: 106.1000, time: '1935-01-29', description: '土城战役受挫后，红军果断向西渡过赤水河，向扎西集结。', image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&q=80&w=400', stage: '四渡赤水' },
            { id: '4-2', name: '二渡赤水 (太平渡)', lat: 28.3000, lng: 106.4000, time: '1935-02-18', description: '红军乘敌不备，回师东渡赤水，重占遵义，取得长征以来最大的一次胜利。', image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&q=80&w=400', stage: '四渡赤水' },
            { id: '4-3', name: '三渡赤水 (茅台)', lat: 27.8000, lng: 106.0000, time: '1935-03-16', description: '为迷惑敌人，红军在茅台镇附近再次西渡赤水河，将敌军主力引向川南。', image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&q=80&w=400', stage: '四渡赤水' },
            { id: '4-4', name: '四渡赤水 (神速东渡)', lat: 28.2000, lng: 106.3000, time: '1935-03-21', description: '红军以极快速度第四次渡过赤水河，彻底跳出了数十万敌军的围追堵截。', image: 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&q=80&w=400', stage: '四渡赤水' },
            { id: '5', name: '巧渡金沙江', lat: 26.2483, lng: 102.8398, time: '1935-05-03', description: '红军南下后兵分三路，以七只小船奋战九天九夜渡过金沙江。', image: 'https://images.unsplash.com/photo-1436891620584-47fd0e565afb?auto=format&fit=crop&q=80&w=400', stage: '转战西南' },
            { id: '6', name: '强渡大渡河', lat: 29.2312, lng: 102.2618, time: '1935-05-25', description: '十七勇士强渡大渡河，在敌人视为插翅难飞的天险防线上打开了一个缺口。', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400', stage: '北上抗日' },
            { id: '7', name: '飞夺泸定桥', lat: 29.9142, lng: 102.2351, time: '1935-05-29', description: '红四团昼夜奔袭240里，二十二名突击队员冒着枪林弹雨攀踏着铁索夺取泸定桥。', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=400', stage: '北上抗日' },
            { id: '8', name: '爬雪山', lat: 30.7381, lng: 102.7314, time: '1935-06-12', description: '红军翻越了长征途中第一座大雪山——海拔4114米的夹金山。', image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=400', stage: '雪山草地' },
            { id: '9', name: '过草地', lat: 32.6186, lng: 102.5089, time: '1935-08-21', description: '红军历尽艰险通过了渺无人烟、环境恶劣的松潘草地，挑战了人类生存极限。', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=400', stage: '雪山草地' },
            { id: '10', name: '吴起镇会师', lat: 36.9272, lng: 108.1754, time: '1935-10-19', description: '中央红军到达陕北吴起镇，与陕北红军胜利会师，中央红军长征宣告结束。', image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=400', stage: '胜利会师' }
        ];

        // --- 状态管理 ---
        let currentMode = 'visitor';
        let nodes = [];
        let activeNodeId = null;
        let map, layerGroup, mainRouteLayer;

        // 新增：避免拖动时地图“自己跑”
        let isUserInteracting = false;
        const TARGET_FOCUS_ZOOM = 6;
        const FLY_DURATION_FAST = 0.8;
        let hasAutoCenteredForActive = false;
        let didInitialFit = false;
        let popupOpenedForActive = false;
        async function loadNodesFromStatic() {
            // 防缓存：避免 Pages 缓存旧 json
            const url = `data/nodes.json?v=${Date.now()}`;
            const resp = await fetch(url, { cache: 'no-store' });
            if (!resp.ok) throw new Error(`Failed to load ${url}: ${resp.status}`);
            return await resp.json();
        }

        function validateNodesShape(arr) {
            if (!Array.isArray(arr)) return false;
            for (const n of arr) {
                if (!n) return false;
                if (typeof n.id !== 'string') return false;
                if (typeof n.name !== 'string') return false;
                if (typeof n.lat !== 'number') return false;
                if (typeof n.lng !== 'number') return false;
            }
            return true;
        }
        async function init() {
            try {
                let loaded = null;

                // 1) 优先从 docs/data/nodes.json 读取（GitHub Pages 共享数据源）
                try {
                loaded = await loadNodesFromStatic();
                if (!validateNodesShape(loaded)) throw new Error('nodes.json 结构不合法');
                nodes = loaded;
                } catch (e) {
                console.warn('nodes.json 加载失败，回退 DEFAULT_NODES：', e);
                nodes = [...DEFAULT_NODES];
                }

                sortNodes();
                if (nodes.length > 0) activeNodeId = nodes[0].id;

                initMap();
                updateUI();

                // 初次 fitBounds 仅一次（你已经做过）
                if (!didInitialFit && nodes.length > 1) {
                didInitialFit = true;
                const latlngs = nodes.map(n => [n.lat, n.lng]);
                map.fitBounds(L.polyline(latlngs).getBounds(), { padding: [50, 50] });
                }

                // 时间轴事件
                document.getElementById('timelineSlider').addEventListener('input', (e) => {
                const index = parseInt(e.target.value);
                if (nodes[index]) setActiveNode(nodes[index].id);
                });

                // 导入 JSON 的监听
                setupImportJsonHandler();
            } catch (err) {
                console.error('初始化失败：', err);
            }
        }
        function exportNodesJson() {
            try {
                const data = JSON.stringify(nodes, null, 2);
                const blob = new Blob([data], { type: 'application/json;charset=utf-8' });

                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = 'nodes.json';
                document.body.appendChild(a);
                a.click();
                a.remove();

                URL.revokeObjectURL(a.href);
                showToast('已导出 nodes.json（请上传覆盖 docs/data/nodes.json）');
            } catch (e) {
                console.error(e);
                showToast('导出失败，请看控制台');
            }
        }

        function triggerImportJson() {
            const input = document.getElementById('importJsonInput');
            if (!input) return;
            input.value = '';
            input.click();
        }

        function setupImportJsonHandler() {
            const input = document.getElementById('importJsonInput');
            if (!input) return;

            input.addEventListener('change', async (e) => {
                const file = e.target.files && e.target.files[0];
                if (!file) return;

                try {
                const text = await file.text();
                const imported = JSON.parse(text);

                if (!validateNodesShape(imported)) {
                    showToast('导入失败：JSON 节点结构不正确（至少需要 id/name/lat/lng）');
                    return;
                }

                nodes = imported;
                sortNodes();
                activeNodeId = nodes.length ? nodes[0].id : null;

                updateUI();
                showToast('导入成功：已在页面预览（可再导出并提交到 GitHub）');
                } catch (err) {
                console.error(err);
                showToast('导入失败：JSON 格式错误');
                }
            });
        }
        function sortNodes() {
            nodes.sort((a, b) => new Date(a.time) - new Date(b.time));
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMsg').innerText = msg;
            toast.classList.remove('opacity-0', 'translate-y-4');
            setTimeout(() => toast.classList.add('opacity-0', 'translate-y-4'), 2500);
        }

        function initMap() {
            const mapBounds = L.latLngBounds(L.latLng(-10, 60), L.latLng(60, 150));

            map = L.map('map', { 
                zoomControl: false,
                maxBounds: mapBounds,
                maxBoundsViscosity: 1.0,
                minZoom: 4
            }).setView([30, 105], 5);

            L.control.zoom({ position: 'topright' }).addTo(map);

            // --- 底图们 ---
            // 高德矢量
            // 高德矢量（复古）
            const gaodeVector = L.tileLayer(
            'https://wprd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&style=7&x={x}&y={y}&z={z}',
            { subdomains: ['1','2','3','4'], maxZoom: 18, minZoom: 4, noWrap: true, className: 'historical-map-tiles' }
            );

            // 高德影像（卫星）
            const gaodeSat = L.tileLayer(
            'https://webst0{s}.is.autonavi.com/appmaptile?style=6&x={x}&y={y}&z={z}',
            { subdomains: ['1','2','3','4'], maxZoom: 18, minZoom: 4, noWrap: true }
            );

            // 高德影像注记（路网/地名标注，叠加层）
            const gaodeSatLabel = L.tileLayer(
            'https://webst0{s}.is.autonavi.com/appmaptile?style=8&x={x}&y={y}&z={z}',
            { subdomains: ['1','2','3','4'], maxZoom: 18, minZoom: 4, noWrap: true, opacity: 0.95 }
            );

            // ===== 默认加载：卫星 + 注记 =====
            gaodeSat.addTo(map);
            gaodeSatLabel.addTo(map);

            // 图层控制
            const baseLayers = {
            '高德（卫星影像）': gaodeSat,
            '高德（复古矢量）': gaodeVector
            };

            const overlays = {
            '卫星注记': gaodeSatLabel
            };

            L.control.layers(baseLayers, overlays, { position: 'topright', collapsed: true }).addTo(map);

            layerGroup = L.layerGroup().addTo(map);
            mainRouteLayer = L.layerGroup().addTo(map);

            map.on('click', (e) => {
                if (currentMode === 'admin') {
                    document.getElementById('nodeLat').value = e.latlng.lat.toFixed(6);
                    document.getElementById('nodeLng').value = e.latlng.lng.toFixed(6);
                }
            });
            map.on('baselayerchange', (e) => {
            // 切到复古矢量时自动关掉注记，切回卫星时自动打开注记
            if (e.name === '高德（复古矢量）') {
                if (map.hasLayer(gaodeSatLabel)) map.removeLayer(gaodeSatLabel);
            } else if (e.name === '高德（卫星影像）') {
                if (!map.hasLayer(gaodeSatLabel)) map.addLayer(gaodeSatLabel);
            }
            });
            map.on('dragstart zoomstart movestart', () => {
                isUserInteracting = true;
                lastUserInteractionAt = Date.now();
                // 用户开始操作地图 => 视为“已经完成自动居中”，后续绝不再拉回
                hasAutoCenteredForActive = true;
            });

            // 结束后不要立刻 updateUI（会重建marker、重启动画），只做轻量刷新：路线 + 标签
            map.on('dragend zoomend moveend', () => {
                lastUserInteractionAt = Date.now();
                setTimeout(() => { isUserInteracting = false; }, 150);

                // 轻量刷新：只重绘路线（箭头scale会变）+ 只更新标签稀疏显示
                refreshRouteAndLabels();
            });
        }

        function getCurvePoints(points, numOfSegments = 25) {
            if (points.length < 2) return points;
            let res = [];
            let pts = [points[0], ...points, points[points.length - 1]];
            for (let i = 1; i < pts.length - 2; i++) {
                for (let t = 0; t <= numOfSegments; t++) {
                    let t1 = t / numOfSegments;
                    let t2 = t1 * t1;
                    let t3 = t2 * t1;
                    let pt1 = pts[i - 1], pt2 = pts[i], pt3 = pts[i + 1], pt4 = pts[i + 2];

                    let lat = 0.5 * ((2 * pt2[0]) + (-pt1[0] + pt3[0]) * t1 + (2 * pt1[0] - 5 * pt2[0] + 4 * pt3[0] - pt4[0]) * t2 + (-pt1[0] + 3 * pt2[0] - 3 * pt3[0] + pt4[0]) * t3);
                    let lng = 0.5 * ((2 * pt2[1]) + (-pt1[1] + pt3[1]) * t1 + (2 * pt1[1] - 5 * pt2[1] + 4 * pt3[1] - pt4[1]) * t2 + (-pt1[1] + 3 * pt2[1] - 3 * pt3[1] + pt4[1]) * t3);
                    res.push([lat, lng]);
                }
            }
            return res;
        }
        // ===== 像素箭头（固定尺寸，不随 zoom 放大）=====
        let arrowAnimTimer = null;
        let arrowAnimOffset = 0;
        let arrowsLayer = null;

        // 将 latlng 曲线点转换为屏幕像素点
        function curveLatLngsToPoints(curvePoints) {
            return curvePoints.map(ll => map.latLngToContainerPoint([ll[0], ll[1]]));
        }

        // 在像素坐标中，从 polylinePoints 上按“步长”生成箭头（每个箭头用 polyline 画回地理坐标）
        function renderMilitaryArrowsFixedPx(curvePoints, opts = {}) {
        const {
            stepPx = 80,         // 箭头间距（像素）
            arrowLenPx = 18,     // 箭头长度（像素）
            arrowHeadPx = 7,     // 箭头头部展开宽（像素）
            shaftPx = 10,        // 箭杆长度（像素，箭头尖端往回的那段）
            weight = 2.4,
            opacity = 0.95,
            offsetPx = 0
        } = opts;

        if (!arrowsLayer) arrowsLayer = L.layerGroup().addTo(mainRouteLayer);
        arrowsLayer.clearLayers();

        const pts = curveLatLngsToPoints(curvePoints);
        if (pts.length < 3) return;

        // 沿线累计长度，用于按像素距离布点
        let acc = 0;
        let nextAt = offsetPx;

        for (let i = 1; i < pts.length; i++) {
            const a = pts[i - 1];
            const b = pts[i];
            const segLen = a.distanceTo(b);

            while (acc + segLen >= nextAt) {
            const t = (nextAt - acc) / segLen; // 0~1 在该段内插值位置
            const x = a.x + (b.x - a.x) * t;
            const y = a.y + (b.y - a.y) * t;

            // 用该段方向作为箭头方向
            const dx = (b.x - a.x);
            const dy = (b.y - a.y);
            const dlen = Math.sqrt(dx*dx + dy*dy) || 1;
            const ux = dx / dlen;
            const uy = dy / dlen;

            // 垂直方向
            const px = -uy;
            const py = ux;

            // 箭头结构（像素坐标）
            const tip = L.point(x, y);
            const tail = L.point(x - ux * arrowLenPx, y - uy * arrowLenPx);
            const shaftHead = L.point(x - ux * shaftPx, y - uy * shaftPx);

            const left = L.point(
                x - ux * shaftPx + px * arrowHeadPx,
                y - uy * shaftPx + py * arrowHeadPx
            );
            const right = L.point(
                x - ux * shaftPx - px * arrowHeadPx,
                y - uy * shaftPx - py * arrowHeadPx
            );

            // 像素点 -> latlng（再用 Leaflet polyline 画出来）
            const llTail = map.containerPointToLatLng(tail);
            const llShaftHead = map.containerPointToLatLng(shaftHead);
            const llTip = map.containerPointToLatLng(tip);
            const llLeft = map.containerPointToLatLng(left);
            const llRight = map.containerPointToLatLng(right);

            // 箭杆
            L.polyline([llTail, llShaftHead], {
                color: '#ffffff',
                weight,
                opacity,
                lineCap: 'round',
                lineJoin: 'round'
            }).addTo(arrowsLayer);

            // 箭头
            L.polyline([llLeft, llTip, llRight], {
                color: '#ffffff',
                weight,
                opacity,
                lineCap: 'round',
                lineJoin: 'round'
            }).addTo(arrowsLayer);

            // 可选：战术短横线（更军事风）
            const barHalf = 5; // px
            const mid = L.point(x - ux * (shaftPx + 5), y - uy * (shaftPx + 5));
            const barL = L.point(mid.x + px * barHalf, mid.y + py * barHalf);
            const barR = L.point(mid.x - px * barHalf, mid.y - py * barHalf);

            L.polyline([map.containerPointToLatLng(barL), map.containerPointToLatLng(barR)], {
                color: '#ffffff',
                weight: Math.max(1.6, weight - 0.6),
                opacity: 0.7,
                lineCap: 'round'
            }).addTo(arrowsLayer);

            nextAt += stepPx;
            }

            acc += segLen;
        }
        }
        function focusToNode(node, { force = false } = {}) {
            if (!map || !node) return;

            // force=true：无视用户交互，强制居中（时间轴切换建议用这个）
            if (!force && isUserInteracting) return;

            const targetLatLng = [node.lat, node.lng];
            const currentZoom = map.getZoom();

            // 规则：如果当前已经“比预设更近或相等”（zoom >= TARGET_FOCUS_ZOOM）就不缩放，只居中
            if (currentZoom >= TARGET_FOCUS_ZOOM) {
                map.panTo(targetLatLng, { animate: true, duration: 0.35 });
                return;
            }

            // 否则正常缩放居中（缩放速度更快）
            map.flyTo(targetLatLng, TARGET_FOCUS_ZOOM, {
                animate: true,
                duration: FLY_DURATION_FAST,
                easeLinearity: 0.35
            });
        }

        function drawHistoricalRoute() {
            mainRouteLayer.clearLayers();

            // 停掉旧动画
            if (arrowAnimTimer) {
                clearInterval(arrowAnimTimer);
                arrowAnimTimer = null;
            }

            arrowsLayer = null; // 让 render 函数重新创建 layerGroup

            if (nodes.length < 2) return;

            const dynamicRoutePoints = nodes.map(n => [n.lat, n.lng]);
            const curvePoints = getCurvePoints(dynamicRoutePoints);

            // 图层 1：底层弥散发光阴影
            L.polyline(curvePoints, {
                color: '#ef4444',
                weight: 12,
                opacity: 0.25,
                lineJoin: 'round',
                lineCap: 'round'
            }).addTo(mainRouteLayer);

            // 图层 2：路线实心核心骨干
            L.polyline(curvePoints, {
                color: '#991b1b',
                weight: 4,
                opacity: 0.85,
                lineJoin: 'round',
                lineCap: 'round'
            }).addTo(mainRouteLayer);

            // 初次渲染（固定像素尺寸）
            renderMilitaryArrowsFixedPx(curvePoints, {
                stepPx: 90,
                arrowLenPx: 18,
                arrowHeadPx: 7,
                shaftPx: 10,
                weight: 2.4,
                opacity: 0.95,
                offsetPx: arrowAnimOffset
            });

            // 慢速动画：每次偏移一点像素（不会随 zoom 变大）
            const intervalMs = 160;  // 越大越慢
            const speedPx = 2;       // 每帧偏移多少像素（越小越慢）

            arrowAnimTimer = setInterval(() => {
                arrowAnimOffset = (arrowAnimOffset + speedPx) % 90; // 90 要与 stepPx 对应（或用变量）
                renderMilitaryArrowsFixedPx(curvePoints, {
                stepPx: 90,
                arrowLenPx: 18,
                arrowHeadPx: 7,
                shaftPx: 10,
                weight: 2.4,
                opacity: 0.95,
                offsetPx: arrowAnimOffset
                });
            }, intervalMs);
        }
        function refreshRouteAndLabels() {
            // 路线重绘（包含箭头动画）
            drawHistoricalRoute();

            // 标签稀疏化更新：最简单的方法是重建 marker（你的点不多，性能OK）
            // 但为了避免“抢鼠标”，这里不要触发 focusToNode，也不要触发 setActiveNode。
            // 所以我们调用一个“只重绘点但不居中”的版本：
            renderNodes({ noAutoCenter: true });
        }
        function computeVisibleLabelIds(nodes, map, minPixelDist = 55) {
            // 按时间排序后的 nodes 顺序扫描：太近则跳过，保证“密集区域只显示一个”
            const visible = new Set();
            const acceptedPoints = []; // 存已经显示标签的像素坐标

            for (const n of nodes) {
                const p = map.latLngToContainerPoint([n.lat, n.lng]);

                let tooClose = false;
                for (const ap of acceptedPoints) {
                    const dx = p.x - ap.x;
                    const dy = p.y - ap.y;
                    if ((dx * dx + dy * dy) < (minPixelDist * minPixelDist)) {
                        tooClose = true;
                        break;
                    }
                }

                if (!tooClose) {
                    visible.add(n.id);
                    acceptedPoints.push(p);
                }
            }

            return visible;
        }
        function renderNodes({ noAutoCenter = false } = {}) {
            layerGroup.clearLayers();

            // 只有正常 UI 更新时才重绘路线；拖动/缩放后的轻量刷新不在这里重绘
            if (!noAutoCenter) {
                drawHistoricalRoute();
            }
            const visibleLabelIds = computeVisibleLabelIds(nodes, map, 55);
            nodes.forEach(node => {
                const isActive = node.id === activeNodeId;

                const iconHtml = isActive 
                    ? `<div class="w-8 h-8 relative flex items-center justify-center transform -translate-x-1 -translate-y-1">
                          <div class="absolute w-full h-full bg-[#ef4444] rounded-full opacity-40 animate-ping"></div>
                          <div class="relative w-6 h-6 bg-gradient-to-br from-[#ef4444] to-[#991b1b] border-[3px] border-[#fbbf24] rounded-full shadow-[0_0_15px_rgba(220,38,38,0.9)] flex items-center justify-center">
                              <div class="w-1.5 h-1.5 bg-white rounded-full"></div>
                          </div>
                       </div>`
                    : `<div class="w-4 h-4 bg-[#b91c1c] border-2 border-white rounded-full shadow-md opacity-90 hover:scale-125 transition-transform cursor-pointer hover:bg-[#ef4444]"></div>`;

                const customIcon = L.divIcon({
                    className: 'custom-leaflet-icon',
                    html: iconHtml,
                    iconSize: isActive ? [32, 32] : [16, 16],
                    iconAnchor: isActive ? [16, 16] : [8, 8],
                });

                const marker = L.marker([node.lat, node.lng], {
                    icon: customIcon,
                    zIndexOffset: isActive ? 1000 : 0
                }).addTo(layerGroup);

                const popupHtml = `
                    <div class="w-[260px] font-sans flex flex-col">
                        ${node.image ? `<div class="relative w-full h-36 overflow-hidden">
                            <img src="${node.image}" alt="${node.name}" class="w-full h-full object-cover transition-transform duration-700 hover:scale-110" onerror="this.style.display='none'">
                            <div class="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>` : ''}
                        <div class="p-5 bg-white">
                            <h3 class="text-xl font-black text-[#991b1b] mb-1 leading-tight serif-font">${node.name}</h3>
                            <div class="text-[11px] text-gray-500 font-bold mb-3 pb-2 border-b border-gray-100 flex justify-between uppercase tracking-wider">
                                <span>${node.time}</span>
                                <span class="text-[#ef4444] bg-red-50 px-2 rounded-sm">${node.stage || ''}</span>
                            </div>
                            <p class="text-sm text-gray-600 leading-relaxed max-h-36 overflow-y-auto pr-1 text-justify">${node.description || ''}</p>
                        </div>
                    </div>
                `;
                // 常驻标题标签（按稀疏化规则决定是否显示）
                marker.bindTooltip(node.name, {
                    permanent: true,
                    direction: 'top',
                    offset: [0, -10],
                    opacity: 1,
                    className: 'node-label'
                });

                // 稀疏化：太密的点就不显示tooltip（四渡赤水自然只剩一个）
                if (visibleLabelIds.has(node.id)) {
                    marker.openTooltip();
                } else {
                    marker.closeTooltip();
                }

                marker.bindPopup(popupHtml, {
                className: 'custom-popup',
                closeButton: false,
                minWidth: 260,
                maxWidth: 260,
                offset: [0, isActive ? -12 : -5],
                autoPan: false,          // 关键：禁止为了 popup 自动平移地图
                autoClose: false,        // 可选：避免频繁切换时闪烁
                closeOnClick: false      // 可选：点击地图不自动关（看你想要）
                });

                if (isActive && currentMode === 'visitor' && !popupOpenedForActive) {
                    marker.openPopup();
                    popupOpenedForActive = true;
                }

                marker.on('click', () => {
                    setActiveNode(node.id);
                    if (currentMode === 'admin') editNode(node.id);
                });
            });

        }

        function setMode(mode) {
            currentMode = mode;
            
            const btnVisitor = document.getElementById('btnVisitorMode');
            const btnAdmin = document.getElementById('btnAdminMode');
            const adminPanel = document.getElementById('adminPanel');
            const timelineOverlay = document.getElementById('timelineOverlay');
            const adminMapTip = document.getElementById('adminMapTip');

            if (mode === 'visitor') {
                btnVisitor.className = "flex items-center space-x-1 sm:space-x-2 px-4 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all duration-300 bg-white/95 text-[#991b1b] shadow-sm transform scale-100";
                btnAdmin.className = "flex items-center space-x-1 sm:space-x-2 px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all duration-300 text-white/80 hover:bg-white/20 hover:text-white";
                adminPanel.classList.add('hidden');
                adminPanel.classList.remove('flex');
                timelineOverlay.classList.remove('hidden');
                adminMapTip.classList.add('hidden');
                resetForm();
            } else {
                btnAdmin.className = "flex items-center space-x-1 sm:space-x-2 px-4 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all duration-300 bg-white/95 text-[#991b1b] shadow-sm transform scale-100";
                btnVisitor.className = "flex items-center space-x-1 sm:space-x-2 px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all duration-300 text-white/80 hover:bg-white/20 hover:text-white";
                adminPanel.classList.remove('hidden');
                adminPanel.classList.add('flex');
                timelineOverlay.classList.add('hidden');
                adminMapTip.classList.remove('hidden');
                renderAdminList();
            }
            
            setTimeout(() => {
                map.invalidateSize();
                renderNodes();
            }, 100);
        }

        function setActiveNode(id) {
            activeNodeId = id;
            popupOpenedForActive = false;
            // 切换 active 节点时，允许居中一次
            hasAutoCenteredForActive = false;

            updateUI();

            const node = nodes.find(n => n.id === activeNodeId);
            if (!node) return;

            if (!hasAutoCenteredForActive) {
                focusToNode(node, { force: false });
                hasAutoCenteredForActive = true;
            }
        }

        function updateUI() {
            renderNodes();
            if (currentMode === 'visitor') updateTimeline();
            else renderAdminList();
        }

        function updateTimeline() {
            if (nodes.length === 0) return;
            
            const index = nodes.findIndex(n => n.id === activeNodeId);
            const node = nodes[index];
            if (!node) return;

            document.getElementById('tlTitle').innerText = node.name;
            document.getElementById('tlTime').innerText = node.time;
            document.getElementById('tlStage').innerText = node.stage || '';

            document.getElementById('btnPrev').disabled = index === 0;
            document.getElementById('btnNext').disabled = index === nodes.length - 1;

            const slider = document.getElementById('timelineSlider');
            slider.max = nodes.length - 1 > 0 ? nodes.length - 1 : 1;
            slider.value = index;

            const percentage = (index / (nodes.length - 1 || 1)) * 100;
            document.getElementById('sliderProgress').style.width = `${percentage}%`;

            const labelsContainer = document.getElementById('timelineLabels');
            labelsContainer.innerHTML = '';
            
            const isMobile = window.innerWidth < 768;
            
            nodes.forEach((n, i) => {
                const isSelected = i === index;
                if (isMobile && !isSelected && i !== 0 && i !== nodes.length - 1) return;

                const percent = (i / (nodes.length - 1 || 1)) * 100;
                const div = document.createElement('div');
                div.className = `absolute transform -translate-x-1/2 transition-all duration-500 ${isSelected ? 'text-[#b91c1c] font-black scale-110 top-0 text-xs sm:text-sm' : 'text-gray-400 font-medium top-1 text-[10px] sm:text-xs'}`;
                div.style.left = `${percent}%`;
                div.innerText = n.time.substring(0, 7);
                labelsContainer.appendChild(div);
            });
        }

        function prevNode() {
            const index = nodes.findIndex(n => n.id === activeNodeId);
            if (index > 0) setActiveNode(nodes[index - 1].id);
        }

        function nextNode() {
            const index = nodes.findIndex(n => n.id === activeNodeId);
            if (index < nodes.length - 1) setActiveNode(nodes[index + 1].id);
        }

        function renderAdminList() {
            document.getElementById('nodeCountText').innerText = `收录节点 (${nodes.length})`;
            const list = document.getElementById('adminNodeList');
            list.innerHTML = '';

            nodes.forEach(node => {
                const isSelected = node.id === activeNodeId;
                const li = document.createElement('li');
                li.className = `flex items-center justify-between p-3 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'bg-red-50 border-red-200 shadow-sm' : 'bg-white border-transparent hover:border-gray-100 hover:shadow-sm'}`;
                li.onclick = () => { editNode(node.id); setActiveNode(node.id); };

                li.innerHTML = `
                    <div class="flex flex-col">
                        <span class="text-sm font-bold text-gray-800">${node.name}</span>
                        <span class="text-[11px] text-gray-400 font-medium mt-0.5">${node.time || ''}</span>
                    </div>
                    <button onclick="deleteNode(event, '${node.id}')" class="text-gray-300 hover:text-[#ef4444] p-1.5 rounded-lg hover:bg-red-100 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                `;
                list.appendChild(li);
            });
        }

        function saveNode() {
            const id = document.getElementById('nodeId').value;
            const name = document.getElementById('nodeName').value.trim();
            const time = document.getElementById('nodeTime').value;
            const lat = document.getElementById('nodeLat').value;
            const lng = document.getElementById('nodeLng').value;
            const stage = document.getElementById('nodeStage').value;
            const image = document.getElementById('nodeImage').value;
            const desc = document.getElementById('nodeDesc').value;

            if (!name || !lat || !lng) {
                showToast("节点名称与坐标不能为空！");
                return;
            }

            const newNode = {
                id: id || Date.now().toString(),
                name, time, lat: parseFloat(lat), lng: parseFloat(lng), stage, image, description: desc
            };

            if (id) {
                const index = nodes.findIndex(n => n.id === id);
                if (index !== -1) nodes[index] = newNode;
            } else {
                nodes.push(newNode);
            }

            sortNodes();
            setActiveNode(newNode.id);
            resetForm();
            showToast("已在本次会话保存（记得导出JSON并提交到GitHub）");
        }

        function editNode(id) {
            const node = nodes.find(n => n.id === id);
            if (!node) return;
            
            document.getElementById('nodeId').value = node.id;
            document.getElementById('nodeName').value = node.name;
            document.getElementById('nodeTime').value = node.time;
            document.getElementById('nodeLat').value = node.lat;
            document.getElementById('nodeLng').value = node.lng;
            document.getElementById('nodeStage').value = node.stage || '';
            document.getElementById('nodeImage').value = node.image || '';
            document.getElementById('nodeDesc').value = node.description || '';
        }

        function deleteNode(event, id) {
            event.stopPropagation();
            if (confirm("删除后无法恢复，确定要移除该历史节点吗？")) {
                nodes = nodes.filter(n => n.id !== id);
                if (activeNodeId === id) activeNodeId = nodes.length > 0 ? nodes[0].id : null;
                resetForm();
                updateUI();
                showToast("已在本次会话移除（记得导出JSON并提交到GitHub）");
            }
        }

        function resetForm() {
            document.getElementById('nodeId').value = '';
            document.getElementById('nodeName').value = '';
            document.getElementById('nodeTime').value = '';
            document.getElementById('nodeLat').value = '';
            document.getElementById('nodeLng').value = '';
            document.getElementById('nodeStage').value = '';
            document.getElementById('nodeImage').value = '';
            document.getElementById('nodeDesc').value = '';
        }

        window.addEventListener('resize', () => {
            if (currentMode === 'visitor') updateTimeline();
        });

        window.onload = init;
