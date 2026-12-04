/**
 * 血液科病房 Orientation Brochure (v2024) 結構化內容渲染
 * 涵蓋：病房常規 & 縮寫、輸血指引 & ABO 血型對照、化療 & 檢查處置、
 *      值班急症 (FN/PCP/AmB/電解質)、GVHD、CAR-T & 雙特異性抗體、疾病個論 (Flow + 7 大疾病)
 */
(function () {
  function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  // 1. 病房常規 & 輸血 (#sec-ward-routine)
  function renderWardRoutine() {
    setHtml(
      "tab-wr-routine",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">學習重點（General &amp; Hematology）</div>
            <ul class="guideline-list">
              <li><strong>General medicine：</strong>Febrile neutropenia 處置、異常血球檢驗評估、電解質矯正、病房處置（CVC、DLC、Lumbar puncture、胸腹水抽吸、Bedside echo、BM study、插管）。</li>
              <li><strong>Hematology：</strong>血液抹片與檢驗判讀、Myeloid (AML/MDS/CML)、Lymphoid (ALL/CLL/HL/NHL)、Plasma cell (MM)、Auto/Allo-HSCT、化療副作用、TLS 與 GVHD (Acute/Chronic)。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">每日查房 4 步驟 &amp; 看 Data 時程</div>
            <ul class="guideline-list">
              <li><strong>病人清單 4 要素：</strong>(1) 化療／移植 Day ___ (TPR sheet 註記)；(2) 最近 WBC, Hb, Plt；(3) 發燒／Focus／Abx Day；(4) Complaints 與 GVHD signs。</li>
              <li><strong>看 Data 時間：</strong>每日 <code>10:00–11:00</code>、<code>13:00–14:00</code> 儘快開血單（記得<strong>電血與減白</strong>）；生命徵象「新增天數提示」填化療與免疫抑制劑日期；咳／喘／燒必測 <strong>SpO₂</strong>。</li>
              <li><strong>下班前確認：</strong>當天抽血 data 看過才可離開，所有 K / Mg 低下皆須找出原因並矯正（併用利尿劑／腹瀉／Ampho-B 時勿只補口服 KCl）。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">抽血、檢驗、出院與感控重點</h3>
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">抽血與常規追蹤規則</div>
            <ul class="guideline-list">
              <li><strong>CBC &amp; D/C：</strong>原則一三五追蹤；<strong>週一至週六上午開 Central 單</strong>（急檢室非上班時間僅機器分類易不準；週日開急單可不送 D/C）。<strong>WBC &lt; 500/μL 不用抽 D/C</strong>（除非 VS 要求）。</li>
              <li><strong>BCS / 電解質：</strong>每週 1–2 次；打 <strong>Ampho-B</strong> 因腎流失，<strong>K 與 Mg 需 QD 或 QOD 追蹤</strong>。</li>
              <li><strong>TLS 預防：</strong>高 Tumor burden 給足夠 Hydration + Feburic 0.5# QD；Uric acid &gt; 10（Leukemia / High-grade lymphoma）可健保用 Rasburicase，<strong>檢體須冰浴</strong>。</li>
              <li><strong>移植後／長期 Voriconazole 例行追蹤（週一四上機）：</strong>文字醫囑開立 <code>Check CMV viral load and Aspergillus Ag QW1, extend to QW4 if positive</code>（移植後加開 <code>EBV viral load QW1</code>），前一天開單。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">住院、出院與感控隔離</div>
            <ul class="guideline-list">
              <li><strong>住院必備：</strong>至少一次 PT/aPTT、U/A、Stool OB；骨髓檢查 Cytogenetics 需 2 週（染色體室分機 <code>65452</code>）。</li>
              <li><strong>出院醫囑（前一天開好）：</strong>門診預約（1–2 週內）、帶藥（B 肝藥查 GI/Hema；Antifungal 找 ID；CHOP 類固醇勿超日數）、回診抽血（CsA/FK-506 提醒<strong>吃藥前抽</strong>）、Pulmonary TB 需約 ID/Chest、Fungal 需約 ID。</li>
              <li><strong>G-CSF 保存：</strong><strong>Granocyte® (100 mcg)</strong> 室溫保存，附液稀釋；<strong>Filgrastim® (300/75 mcg)</strong> <strong>冰箱冷藏</strong>（室溫勿超過 1 天），不必稀釋。</li>
              <li><strong>感控：</strong>接觸隔離穿隔離衣＋手套，勿用自己聽診器；<strong><em>C. difficile</em> 與 VRE 定殖接觸後務必濕洗手</strong>。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">Approach the Patients：腫六點原則</h3>
        <div class="id-mini-card searchable-item">
          <ol class="guideline-list">
            <li><strong>Initial presentation：</strong>何時開始、如何發現、初始 Symptom/sign。</li>
            <li><strong>Definite diagnosis：</strong>診斷分期與預後指標（R-IPI, IPSS-R, FLIPI, Ann Arbor）；Leukemia 記錄<strong>初診斷 Hemogram</strong>（如 APL 初始 WBC 決定高／非高風險）。</li>
            <li><strong>Extent of disease：</strong>有無 CNS、BM 或特殊部位侵犯（依時間順序，如髓外復發）。</li>
            <li><strong>Effects / side effects of previous treatments：</strong>過去治療、療效與副作用。</li>
            <li><strong>Current disease status and treatment plan：</strong>CR / PR / SD / Refractory；有移植計畫者註明 donor 尋覓狀態；<strong>t(9;22) 復發務必註明 BCR::ABL1 突變</strong>（如 T315I 使一代/二代 TKI 失效）。</li>
            <li><strong>Ongoing problems：</strong>本次住院目的與待辦檢查；重要感染史（Fungal, abscess, TB/NTM）優先於單純經驗性換藥；補齊缺漏的 AML 基因 (NPM1, FLT3, RUNX1, CEBPA)、Flow aberrant markers 與染色體。</li>
          </ol>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">常用醫學縮寫速查</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead>
              <tr><th>縮寫</th><th>全名</th><th>縮寫</th><th>全名</th></tr>
            </thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">AML</td><td>acute myeloid leukemia</td><td class="indication-cell">(S)MZL</td><td>(splenic) marginal zone lymphoma</td></tr>
              <tr class="searchable-row"><td class="indication-cell">ALL/LBL</td><td>acute lymphoblastic leukemia/lymphoma</td><td class="indication-cell">PLL / LPL</td><td>prolymphocytic / lymphoplasmacytic lymphoma</td></tr>
              <tr class="searchable-row"><td class="indication-cell">CML</td><td>chronic myeloid leukemia</td><td class="indication-cell">PCNSL</td><td>primary CNS lymphoma</td></tr>
              <tr class="searchable-row"><td class="indication-cell">CLL/SLL</td><td>chronic lymphocytic leukemia / small lymphocytic lymphoma</td><td class="indication-cell">AITL / PTCL</td><td>angioimmunoblastic / peripheral T-cell lymphoma</td></tr>
              <tr class="searchable-row"><td class="indication-cell">(N)HL / DLBCL</td><td>(Non-)Hodgkin / diffuse large B-cell lymphoma</td><td class="indication-cell">MM / MGUS</td><td>multiple myeloma / monoclonal gammopathy of undetermined significance</td></tr>
              <tr class="searchable-row"><td class="indication-cell">MCL / FL</td><td>mantle cell / follicular lymphoma</td><td class="indication-cell">URD / MUD</td><td>unrelated donor / matched unrelated donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">aGVHD / cGVHD</td><td>acute / chronic graft-versus-host disease</td><td class="indication-cell">haplo-HSCT</td><td>haploidentical-HSCT</td></tr>
              <tr class="searchable-row"><td class="indication-cell">BM/CB/PBSC(T/H)</td><td>bone marrow / cord blood / peripheral blood stem cell (+T 移植, +H 收集)</td><td class="indication-cell">TIT / HLA / G-CSF</td><td>triple intrathecal therapy / human leukocyte antigen / granulocyte-CSF</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );

    setHtml(
      "tab-wr-transfusion",
      `<div class="id-tab-inner">
        <div class="callout callout-amber" style="margin-bottom: 14px;">
          <strong>輸血前必備：</strong>本次住院第一次輸血先簽『<strong>輸血同意書</strong>』並填寫「病名」；當天輸血病人務必於 Progress Note 註明 <strong>Indication 及有無輸血反應</strong>。
        </div>

        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">血品醫令 &amp; 輸血閾值</div>
            <ul class="guideline-list">
              <li><strong>血小板：</strong><code>Irradiated Leukocyte dep aph PLT</code></li>
              <li><strong>紅血球：</strong><code>Irradiated Leukocyte-Poor RBC</code>（或 <code>Irradiated Packed RBC + WBC filter</code>）</li>
              <li><strong>無症狀／無出血：</strong><code>PLT &lt; 20k/μL</code>、<code>Hb &lt; 7 g/dL</code> 再考慮輸血。</li>
              <li><strong>剛化療完血球下降期：</strong><code>PLT &lt; 20k/μL</code>、<code>Hb &lt; 8.0 g/dL</code> 考慮預防性輸血。</li>
              <li><strong>有出血：</strong>小流血需 <code>PLT &gt; 50k/μL</code>；大出血或 CNS 出血需 <code>PLT &gt; 100k/μL</code>。</li>
              <li><strong>異體移植者：</strong>需依血型轉換表輸血；<strong>無法確定時輸安全血型（O 型 RBC + AB 型 PLT）</strong>。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">過敏預防、減白與照射（電血）原則</div>
            <ul class="guideline-list">
              <li><strong>Pre-medication：</strong>有過敏史先給 <code>Diphenhydramine 30 mg IV</code>；單用仍過敏下次才加 <code>Solu-Cortef 100 mg IV</code>（儘量不用 steroid）。</li>
              <li><strong>減白：</strong>去除 granulocyte，預防 Febrile reaction、Alloimmunization 與 <strong>CMV 傳播</strong>（重要！特別是準備或已接受移植者；PRBC 以 2U 為單位，保留 1U 給兒科）。</li>
              <li><strong>照射（電血）：</strong>Lymphocyte &lt; 1000 或 BMT 前後必用（習慣上所有血液科病人皆電血），預防 <strong>TA-GVHD</strong>；FFP 與 Cryoprecipitate 不用電或減白。</li>
              <li><strong>HLA-matched PLT：</strong>需提前開立（可備 36–48U，效期 3–5 天）；無 HLA 資料先驗 <code>HLA-ABC (12087B0P)</code> low resolution。</li>
              <li><strong>顆粒球輸注：</strong><code>Irradiated Leukocyte CONC.</code>（不減白但要電），中午前點單、晚上 9–10 點到，丟單無法轉讓。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">侵入性處置／手術前血小板輸注目標（k/μL）</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead>
              <tr><th>CVC</th><th>Diagnostic/Therapeutic Endoscopy</th><th>Lumbar Puncture</th><th>Thoracocentesis</th><th>Major Surgery</th><th>Neuro / Ocular Surgery</th></tr>
            </thead>
            <tbody>
              <tr class="searchable-row">
                <td><strong>&gt; 50</strong></td><td><strong>&gt; 50</strong></td><td><strong>&gt; 50</strong></td><td><strong>&gt; 50</strong></td><td><strong>&gt; 80</strong></td><td><strong>&gt; 100</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="muted-note" style="margin-top: 6px;">若病人合併 Coagulopathy 或使用 Anti-platelet，需考慮輸至更高目標。</p>

        <h3 class="id-subhead" style="margin-top: 18px;">血小板輸注無效評估：CCI (Corrected Count Increment)</h3>
        <div class="id-mini-card searchable-item">
          <p><strong>公式：</strong><code>CCI = [(輸後 − 輸前 PLT/μL) × BSA(m²)] / 輸注血小板數 (×10¹¹)</code>（一袋分離術血小板約 3 × 10¹¹）。</p>
          <p style="margin-top: 6px;"><strong>正常範圍：</strong>1–2 小時 <strong>15,000</strong> ｜ 12 小時 <strong>6,000</strong> ｜ 18–24 小時 <strong>4,500</strong>。若 <strong>1 小時 CCI &lt; 10,000</strong> 暗示免疫性破壞（Immune thrombocytopenia），應加驗 <code>HLA-ABC (12087B0P)</code> 改備 HLA-matched PLT；緊急處置可邊輸血小板邊小心執行。</p>
        </div>
      </div>`
    );

    setHtml(
      "tab-wr-abo",
      `<div class="id-tab-inner">
        <p class="muted-note" style="margin-bottom: 10px;">【表二】異體幹細胞移植後輸血血型對照表（若無法確定轉換階段，請輸安全血型：<strong>O 型 RBC + AB 型 PLT</strong>）。</p>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead>
              <tr>
                <th>Recipient</th><th>Donor</th><th>Phase I<br /><span class="muted-note">All Components</span></th><th>Phase II<br /><span class="muted-note">RBC</span></th><th>Phase II<br /><span class="muted-note">First Choice PLT</span></th><th>Phase II<br /><span class="muted-note">Next Choice PLT</span></th><th>Phase II<br /><span class="muted-note">FFP</span></th><th>Phase III<br /><span class="muted-note">All Components</span></th>
              </tr>
            </thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">O</td><td>A</td><td>Recipient</td><td>O</td><td>A</td><td>AB; B; O</td><td>A, AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">O</td><td>B</td><td>Recipient</td><td>O</td><td>B</td><td>AB; A; O</td><td>B, AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">O</td><td>AB</td><td>Recipient</td><td>O</td><td>AB</td><td>A; B; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">A</td><td>O</td><td>Recipient</td><td>O</td><td>A</td><td>AB; B; O</td><td>A, AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">A</td><td>B</td><td>Recipient</td><td>O</td><td>AB</td><td>B; A; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">A</td><td>AB</td><td>Recipient</td><td>A</td><td>AB</td><td>A; B; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">B</td><td>O</td><td>Recipient</td><td>O</td><td>B</td><td>AB; A; O</td><td>B, AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">B</td><td>A</td><td>Recipient</td><td>O</td><td>AB</td><td>B; A; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">B</td><td>AB</td><td>Recipient</td><td>B</td><td>AB</td><td>B; A; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">AB</td><td>O</td><td>Recipient</td><td>O</td><td>AB</td><td>A; B; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">AB</td><td>A</td><td>Recipient</td><td>A</td><td>AB</td><td>A; B; O</td><td>AB</td><td>Donor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">AB</td><td>B</td><td>Recipient</td><td>B</td><td>AB</td><td>B; A; O</td><td>AB</td><td>Donor</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );
  }

  // 2. 化療 & 檢查處置 (#sec-chemo-proc)
  function renderChemoAndProc() {
    setHtml(
      "tab-cp-chemo",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">化療處方開立與時限</div>
            <ul class="guideline-list">
              <li><strong>流程：</strong>寫化療紙條（貼紙、VS、診斷、最近 lab、處方與劑量、D0 標靶／D1 化療）交病房 CR 確認（外圍病房電話聯絡當日一般照會 CR）。過去治療查 <code>MORE: 抗癌藥品(黃單) → 治療簡史</code>。</li>
              <li><strong>時限：</strong>平日 <strong>15:00 前</strong>、假日 <strong>12:00 前</strong>聯絡 CR（標靶如 Rituximab 由一般藥局發藥不受此限）。</li>
              <li><strong>同意書：</strong>化療同意書由 CR 建黃單後印出；<strong>自費同意書</strong>（如非健保適應症 Rituximab、Bendamustine、FLAG 內 Fludarabine/G-CSF、BCNU）務必先與 VS 確認並簽妥。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">化療常忽略重點 &amp; G-CSF 禁忌</div>
            <ul class="guideline-list">
              <li><strong>精子保存：</strong>男性首次化療前詢問；泌尿科（週四五）或婦產科生殖醫學中心（分機 70950/70955，週一～五）。</li>
              <li><strong>L-asparaginase：</strong>施打前 15 分鐘需做 <strong>Intradermal skin test</strong>。</li>
              <li><strong>High-dose MTX：</strong>Leucovorin rescue 於給完 HDMTX 後 <strong>24 小時</strong>才開始；週一～五晨血抽 MTX level，<strong>&lt; 0.05 μM 即停 Leucovorin</strong>；<strong>禁併用 PPI</strong>。</li>
              <li><strong>Rituximab：</strong>初始流速 <code>25 mL/hr</code> 漸調至 max <code>125 mL/hr</code>；過敏時調回 25 mL/hr 並考慮 Vena + Solu-Cortef。</li>
              <li><strong>已無 Tumor loading (如 CR 者)：</strong>斟酌減量 IVF（如 2000→1000 mL 防喘）與減刪 Feburic。</li>
              <li><strong>G-CSF 原則：</strong>須與化療<strong>間隔 24 小時</strong>；ALL/Lymphoma 嚴重感染可打（5 mcg/kg/day 至 WBC &gt; 4000 或 ANC &gt; 2000）；<strong>未緩解 AML/MDS/MPN 原則禁用（除非危及生命並經 VS 同意）</strong>。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">化療前 B / C 肝 Survey 與 HBV 預防（APASL 2021）</h3>
        <div class="id-mini-card searchable-item" style="margin-bottom: 12px;">
          <ul class="guideline-list">
            <li>化療前必驗 <code>HBsAg, Anti-HBc, Anti-HBs, Anti-HCV</code>（HBsAg+ 加驗 HBV viral load, HBeAg；健保預防給付於化療前 1 週至結束後 6 個月，需先確定化療處方與日期再照會 GI；原本於本院服藥者直接由原 VS 開立）。</li>
            <li><strong>重要健保限制：</strong>Resolved HBV (<code>HBsAg− / Anti-HBc+</code>) 若<strong>單打 Rituximab</strong>，雖為復發高風險但健保不給付，需<strong>自費使用 NUC</strong>（Entecavir 需調腎功能；Vemlidy 於 CCR &lt; 15% 不建議）。</li>
          </ul>
        </div>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead>
              <tr><th style="width: 16%">風險分級</th><th style="width: 44%">HBsAg (+)</th><th style="width: 40%">HBsAg (−) / Anti-HBc (+)</th></tr>
            </thead>
            <tbody>
              <tr class="searchable-row">
                <td class="indication-cell" style="color: var(--danger-text);">High (&gt;10%)</td>
                <td>Anti-CD20 (Rituximab/Ofatumumab/Obinutuzumab)、高劑量類固醇 ≥20 mg/day ≥4 週、強效 Anti-TNF、Anthracyclines、Allo/Auto-HSCT、HCV DAA、ICIs、中重度 TKI (Imatinib/Nilotinib/Dasatinib 等)</td>
                <td>Anti-CD20 單株抗體、Allogeneic HSCT（若合併使用 Abatacept 且 anti-HBs ≤100、或 Steroid ≥20 mg/day 亦須高度警覺）</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell" style="color: var(--amber-text);">Moderate (1–10%)</td>
                <td>非 Anthracycline 細胞毒性化療、Etanercept、中劑量類固醇 10–20 mg/day &gt;4 週、Proteasome inhibitor (Bortezomib)</td>
                <td>Anthracyclines、Autologous HSCT、高劑量類固醇、強效 Anti-TNF、Bortezomib</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell" style="color: var(--teal-text);">Low (&lt;1%)</td>
                <td>MTX、Azathioprine、低劑量類固醇 &lt;10 mg/day</td>
                <td>細胞毒性化療（不含 Anthracyclines）、Etanercept、TKI (Imatinib/Nilotinib/Dasatinib)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`
    );

    setHtml(
      "tab-cp-mucositis",
      `<div class="id-tab-inner">
        <div class="id-grid-2" style="margin-bottom: 16px;">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">化療中常見副作用處置</div>
            <ul class="guideline-list">
              <li><strong>Fluid overload：</strong>體重增加 ≥ 1 kg → 給利尿劑、必要時減量 hydration。</li>
              <li><strong>上腹痛：</strong>PPI（不能吞則 IV；<strong>HDMTX 禁併用</strong>）、Sucralfate、記得驗 Stool OB。</li>
              <li><strong>腹瀉：</strong>Smecta、嚴重可給 Buscopan 1 amp Q8HPRN 或 Imodium 1–2# PO stat；留 Stool OB、pus cell 及 culture。</li>
              <li><strong>Poor intake / 月經出血：</strong>Taita No.5 3 btl/day 僅 480 kcal，吃不下考慮 PPN/TPN；有月經女性化療前開始服 <strong>Diane 1# QD PO</strong>。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">口腔黏膜炎重要原則（院內 P&amp;P）</div>
            <ul class="guideline-list">
              <li>Grade I–III 持續以軟毛牙刷＋開水／NS 濕潤；Grade IV 改海綿牙刷＋清水。</li>
              <li><strong>避免使用含酒精之漱口藥水</strong>（Grade IV 若局部滲血可用紗布沾 Epinephrine 0.1% 止血）。</li>
              <li>若已使用全身性抗黴菌藥，不需再併用 Nystatin 漱口；嚴重疼痛可加 Xylocaine 2% 50 mL in 500 mL NS 漱口或全身性止痛。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead">【表四】口腔黏膜炎分級與照護治療比照表</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead>
              <tr><th style="width: 12%">分級</th><th style="width: 42%">護理照護及飲食指導</th><th style="width: 46%">藥物治療</th></tr>
            </thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">Grade 0</td><td>三餐飯後以軟毛牙刷及牙膏清潔口腔</td><td>不需藥物治療</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Grade I</td><td>三餐飯後及睡前軟毛牙刷清潔、常以開水或 NS 濕潤、護唇膏</td><td>不需藥物治療</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Grade II</td><td>每 4 小時濕潤口腔；採<strong>軟質飲食</strong>、避免刺激性食物</td><td>Nystatin suspension 漱口；口內膏（Kenalog/Nincort 0.1% 2–4 次/天 或 Mundisal gel q3–4h ≤6 次/天）；考慮自費 Betadine 口腔噴液</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Grade III</td><td>每 2 小時濕潤口腔；採<strong>液體飲食</strong></td><td>同 Grade II + <strong>Comfflam spray</strong>（&gt;12 歲 4–8 次/天，每次 1–2 mg，間隔 1.5–3 hr）+ 抗病毒／抗黴菌藥物</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Grade IV</td><td><strong>暫停牙刷</strong>改海綿牙刷與清水、每 2 小時濕潤；依醫囑靜脈營養（PPN/TPN 每 3 日評估），暫停由口進食</td><td>止痛（口內膏、Comfflam spray、Salcoat、<strong>Xylocaine 2% 50 mL in 500 mL NS 漱口 Q4–6H</strong>、全身止痛）+ 止血（0.1% Epinephrine 紗布、輸血小板）+ 抗菌／抗病毒／Glutamine</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );

    setHtml(
      "tab-cp-bm",
      `<div class="id-tab-inner">
        <div class="callout callout-amber" style="margin-bottom: 14px;">
          <strong>Bone Marrow Study 時限與同意書：</strong>實驗室需新鮮檢體，<strong>最晚勿超過 14:30 通知病房 CR</strong>（寫白板；外圍找當日一般照會 fellow）。CR 操作前備妥：<strong>骨髓穿刺同意書</strong>（必填）、<strong>研究用檢體同意書</strong>（初次必填）、病理委託單＋蠟塊同意書（有 Biopsy 時）、Cytogenetics/FISH Request 單（自動印出）。
        </div>

        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">Portal 開單套餐與各疾病加開項目</div>
            <p class="muted-note" style="margin-bottom: 6px;">路徑：<code>診療醫令 → (套餐) 內科部 → 血液科 Hematology → 骨髓檢查</code>（填入正確診斷）</p>
            <ul class="guideline-list">
              <li><strong>記帳醫令：</strong>僅抽吸選 <code>Bone marrow aspiration [$]</code>；有切片選 <code>Bone marrow aspiration and biopsy [$]</code>。</li>
              <li><strong>Aspiration 必開：</strong><code>Bone marrow smear &amp; Differential count</code>。</li>
              <li><strong>Fresh AML 加開：</strong>NPM1、FLT3、RUNX exon 4–9、CEBPA exon 1、Cytochemical stain、與 VS 確認自費 myeloid NGS。</li>
              <li><strong>Fresh ALL 加開：</strong><code>BCR-ABL1 fusion gene assay</code>；<strong>疑 MPN 加開：</strong><code>Mutation screening for MPN</code>；<strong>Fresh MDS 加開：</strong><code>Bone marrow iron staining</code>。</li>
              <li><strong>Biopsy：</strong><code>Surgical pathology Level IV</code>；<strong>Flow：</strong><code>Surface marker for leukemia and lymphoma</code>；<strong>FUO：</strong>加送 Bacterial / Fungus / Mycobacterial 培養。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">qRT-PCR / MRD 追蹤 &amp; 術後衛教</div>
            <ul class="guideline-list">
              <li><strong>可追蹤融合基因：</strong><code>BCR::ABL1</code> t(9;22)、<code>PML::RARa</code> t(15;17)、<code>RUNX1::RUNX1T1</code> t(8;21)、<code>CBFB::MYH11</code> inv(16)/t(16;16)（t(8;21) 或 inv(16) 加送 <strong>KIT exon 8 &amp; exon 17</strong>）；MLL rearrangement 聯絡 719 實驗室；另有 NPM1、RUNX1 定量追蹤。</li>
              <li><strong>術前／術後衛教：</strong>做前先上廁所；<strong>有 Biopsy 躺 1 小時、無則躺 0.5 小時</strong>；24 小時不淋浴；1 週內不提 &gt; 3 kg 重物、不劇烈運動或泡澡游泳。</li>
            </ul>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-cp-proc",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">Lumbar Puncture (CSF Study) &amp; TIT</div>
            <ul class="guideline-list">
              <li><strong>送檢時限：</strong><strong>週一～五 15:00 前送至血液室</strong>（週末勿送；CSF 2–3 mL、胸腹水 10 mL 送 <code>Morphology for Leukemia/Lymphoma (body fluid)</code>）。</li>
              <li><strong>事前準備：</strong><strong>PLT &gt; 50k</strong>、同意書、IT 化療處方、CSF 檢驗單（Flow 加問是否加 <code>transfix</code>）。</li>
              <li><strong>TIT 常用劑量：</strong>先給 <code>Solu-Cortef 50–100 mg</code>，再給 <code>MTX 12–15 mg</code>、<code>Ara-C 20–40 mg</code>（或 Rituximab，非化療藥局發藥勿漏）。</li>
              <li><strong>安全操作：</strong><strong>Xylocaine 針筒務必遠離化療藥</strong>；「<strong>退一進二</strong>」確認回 CSF 順暢再推藥；最後 N/S 1–2 mL flush（勿測 close pressure）；<strong>平躺 4–6 小時</strong>；寫 Procedure Note（含 Time-out）。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">CVC 置放、胸腹水抽吸 &amp; HLA-typing</div>
            <ul class="guideline-list">
              <li><strong>CVC 置放：</strong><strong>PLT &gt; 50k</strong>；血小板低禁用硬針盲找頸部血管，善用 Real-time echo；<strong>Internal jugular vein 優先</strong>，一側血腫失敗改換 <strong>Femoral</strong>（防雙側血腫壓迫氣道），非不得已不用 Subclavian。值班除非有明確導管感染證據（flush 後發燒且 CVC 血培早周邊 &gt; 2h），勿擅自拔除／停用 CVC。</li>
              <li><strong>胸／腹水抽吸：</strong><strong>PLT &gt; 50k</strong>、超音波定位；疑血液疾病送 2–10 mL 至血液室 Morphology（15:00 前）及 Flow。</li>
              <li><strong>HLA-typing：</strong>本人直抽 <code>HLA-A, B, C, DR, DQ</code>（套餐選 Class I / Class II / HLA-C）；<strong>兄弟姊妹先抽 HLA-A, B，相合再補單 C, DR, DQ</strong>，不合則尋求 MUD。</li>
              <li><strong>LN Biopsy：</strong>除病理外確認是否送細菌／黴菌／TB 培養；若需送 Tissue flow 務必先確定時間並通知 CR 聯絡檢驗單位。</li>
            </ul>
          </div>
        </div>
      </div>`
    );
  }

  // 3. 值班急症 Duty Survival (#tab-id-duty)
  function renderDutySurvival() {
    setHtml(
      "tab-id-duty",
      `<div class="id-tab-inner">
        <div class="alert-banner alert-danger" style="margin-bottom: 16px;">
          <div class="alert-icon" aria-hidden="true">⚠</div>
          <div>
            <strong>Febrile Neutropenia (FN) 定義與急症警覺</strong>
            <p><strong>定義：</strong>BT &gt; 38.3°C 或 &gt; 38°C × 1 hr 且 ANC &lt; 500/μL（或 &lt; 1000 但預期 48h 內降至 &lt; 500）。使用類固醇者未必發燒，若出現不明原因 SIRS 或 <strong>qSOFA ≥ 2</strong>（GCS &lt;15、RR ≥22、SBP ≤100）應仍懷疑感染，加驗 Lactate 並算 SOFA；<strong>血液科病人禁給 NSAIDs 退燒</strong>。</p>
          </div>
        </div>

        <h3 class="id-subhead">FN 從頭到腳 PE、檢驗與經驗性抗生素</h3>
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">部位評估與檢驗重點</div>
            <ul class="guideline-list">
              <li><strong>頭頸眼鼻口：</strong>鼻竇叩痛／流血排 Sinus X-ray 或 HRCT + Nasal swab（必要時照會鼻科）；口腔 Mucositis 鑑別 HSV (Valtrex 1# BID 5–7d) 與 Thrush (Mycostatin 4 mL Q6H 或 Diflucan，已有全身性抗黴菌藥不需併用 Mycostatin)；有 Candidemia 待血球恢復照會眼科查眼底。</li>
              <li><strong>肺與腹：</strong>咳喘或無症狀皆先照 CXR（疑黴菌測 GM/Cryptococcal Ag + PJP PCR）；化療後腹痛警覺 <strong>Typhlitis (壞死性腸炎)</strong>；腹瀉查 <em>C. difficile</em> toxin A+B PCR；ALP/rGT 升高合併 ANC 恢復警覺 <strong>Hepatosplenic candidiasis</strong>。</li>
              <li><strong>泌尿與管路：</strong>Neutropenia 即使 UTI 也<strong>不會有 pyuria</strong>；U/C 長 yeast-like 務必電細菌室鑑定菌種；多條中央導管應<strong>每條皆抽一套 B/C &amp; F/C + 一套周邊 B/C</strong>。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">FN 經驗性抗生素策略（持續至 ANC &gt; 500 或滿 7–14 天）</div>
            <ul class="guideline-list">
              <li><strong>一線廣效（含 <em>Pseudomonas</em>）：</strong><code>Cefepime</code>、<code>Tazocin</code> 或 <code>Brosym</code>（用 Brosym 需每週補 Vitamin K）。</li>
              <li><strong>休克或疑 ESBL：</strong>改用 Carbapenem（Mepem / Tienem / Doripenem）± Aminoglycoside。</li>
              <li><strong>休克或疑 GPC / MRSA：</strong>加 Vancomycin 或 Teicoplanin（<strong>皆需 Loading dose</strong>，若 72h 無證據應停藥）。</li>
              <li><strong>疑 VRE：</strong>VRE 定殖且 GPC 菌血症者先用 <code>Daptomycin</code>，依培養調整。</li>
              <li><strong>用 Fluoroquinolone 前：</strong>須有 1 個月內 Sputum AFS + TB culture 陰性報告（緊急時同步重送 3 套痰）。</li>
              <li><strong>持續發燒 3–4 天：</strong>重評焦點與抗黴菌（嚴重黏膜炎／Typhlitis／多處 yeast 定殖：穩定用 Fluconazole，不穩定或抗藥風險用 <strong>Echinocandin</strong>）。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">PCP (PJP)、Amphotericin B 與急症電解質處置</h3>
        <div class="id-grid-3">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">Pneumocystis Pneumonia (PCP)</div>
            <ul class="guideline-list">
              <li><strong>表現：</strong>乾咳、活動易喘、低血氧但 CXR 輕微；好發於長期類固醇或 Fludarabine 未預防者。</li>
              <li><strong>診斷：</strong>首選 <strong>Non-contrast Chest HRCT (GGO)</strong> + Sputum/Deep gargling PJP PCR（鑑別 CMV 肺炎）。</li>
              <li><strong>治療：</strong>一線 IV Sevatrim / PO Baktar（<strong>TMP 10–12 mg/kg/day 分 3–4 次，勿超過 12</strong>），密集監測 AKI、高血鉀、譫妄與肝功能；Non-HIV <strong>不建議常規用類固醇</strong>。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">Amphotericin B (AmB) 安全使用</div>
            <ul class="guideline-list">
              <li><strong>給藥：</strong>必走 <strong>CVC</strong>；Test dose <code>1 mg IV 1 hr</code>（或 0.25 mg/kg/d 24hr）；Pre-med 給 <code>Diphenhydramine 30 mg IV + Acetaminophen 1# PO</code>。</li>
              <li><strong>輸注反應：</strong>減慢滴速、<code>Solu-Cortef 50–100 mg IV</code>、<code>Demerol 35–50 mg IM</code>（<strong>禁 IV push 防猝死</strong>）。</li>
              <li><strong>毒性監測：</strong>足夠 Hydration 防腎毒性；密集追蹤 <strong>K⁺、Mg²⁺</strong>（防低血鉀心律不整）與 RTA。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">電解質急症 &amp; Tumor Lysis (TLS)</div>
            <ul class="guideline-list">
              <li><strong>低血鉀 / 低血鎂：</strong>CVC 可 <code>20 mEq/100 mL</code>（周邊 20 mEq/500 mL 或 T5），每 20 mEq run 1–2 hr；低 Mg 會使低 K 難矯正，每次補 <code>16–32 mEq MgSO₄</code> 慢滴。</li>
              <li><strong>高血鈣 / 低血鈣：</strong>高鈣給 NS hydration + Calcitonin + Aredia/Zometa/Denosumab；低鈣給 CaCl₂ 1 amp（<strong>勿混 NaHCO₃ 或 T5 會沉澱</strong>）。</li>
              <li><strong>高尿酸 / TLS：</strong>Hydration + <code>Feburic 0.5# QD</code>；急淋/高惡性淋巴瘤 UA &gt; 10 可用 <strong>Rasburicase</strong>（0.15–0.2 mg/kg in NS 50 mL ≥30m，<strong>不可泡 Glucose、G6PD 缺乏禁用、檢體冰浴</strong>）。</li>
            </ul>
          </div>
        </div>
      </div>`
    );
  }

  // 4. GVHD (#sec-gvhd)
  function renderGvhd() {
    setHtml(
      "tab-gvhd",
      `<div class="id-tab-inner">
        <div class="callout callout-info" style="margin-bottom: 14px;">
          <strong>移植後病人照顧三重點：</strong>(1) 早期發現 aGVHD 或 cGVHD；(2) 正確評估器官嚴重度；(3) 無法確定時安排 <strong>Tissue proof</strong>（如 Skin / Colonoscopic biopsy），儘早治療。<em>註：現已改依臨床表現與侵犯部位區分 Acute vs Chronic，而非單純以 Day 100 劃分。</em>
        </div>
        <div class="id-grid-2">
          <div class="table-wrap">
            <table class="clinical-table compact">
              <thead><tr><th>【表五】GVHD 危險因子（Donor）</th><th>危險因子（Recipient）</th></tr></thead>
              <tbody>
                <tr class="searchable-row">
                  <td>HLA incompatibility、Sex mismatch (女→男)、Alloimmunization (懷孕/輸血)、幹細胞來源 (<strong>PBSC &gt; BM &gt; CB</strong>)</td>
                  <td>Older age、Conditioning regimens、Inadequate GVHD prophylaxis</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table class="clinical-table compact">
              <thead><tr><th>【表六】分類 (Filipovich 2005)</th><th>發生時間</th><th>Acute 特徵</th><th>Chronic 特徵</th></tr></thead>
              <tbody>
                <tr class="searchable-row"><td class="indication-cell">Classic acute GVHD</td><td>≤ 100 天</td><td>Yes</td><td>No</td></tr>
                <tr class="searchable-row"><td class="indication-cell">Persistent / Recurrent / Late acute</td><td>&gt; 100 天</td><td>Yes</td><td>No</td></tr>
                <tr class="searchable-row"><td class="indication-cell">Classic chronic GVHD</td><td>無時間限制</td><td>No</td><td>Yes</td></tr>
                <tr class="searchable-row"><td class="indication-cell">Overlap syndrome</td><td>無時間限制</td><td>Yes</td><td>Yes</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-gvhd-acute",
      `<div class="id-tab-inner">
        <h3 class="id-subhead">【表七】Acute GVHD 各器官分期 (Glucksberg 1974)</h3>
        <div class="table-wrap" style="margin-bottom: 18px;">
          <table class="clinical-table compact">
            <thead><tr><th>Stage</th><th>Skin（皮疹面積）</th><th>Liver（Bilirubin）</th><th>GI（腹瀉量／症狀）</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">1 (+)</td><td>Maculopapular rash &lt; 25% BSA</td><td>2–3 mg/dL</td><td>500–1000 mL/day</td></tr>
              <tr class="searchable-row"><td class="indication-cell">2 (++)</td><td>Maculopapular rash 25–50% BSA</td><td>3–6 mg/dL</td><td>1000–1500 mL/day</td></tr>
              <tr class="searchable-row"><td class="indication-cell">3 (+++)</td><td>Generalized erythroderma</td><td>6–15 mg/dL</td><td>&gt; 1500 mL/day</td></tr>
              <tr class="searchable-row"><td class="indication-cell">4 (++++)</td><td>Generalized erythroderma + bullae / desquamation</td><td>&gt; 15 mg/dL</td><td>嚴重腹痛 ± 腸阻塞或血便</td></tr>
            </tbody>
          </table>
        </div>

        <div class="id-grid-2">
          <div>
            <h3 class="id-subhead">【表八】Glucksberg Overall Grading</h3>
            <div class="table-wrap">
              <table class="clinical-table compact">
                <thead><tr><th>Grade</th><th>Skin</th><th>Liver</th><th>Gut</th><th>ECOG</th></tr></thead>
                <tbody>
                  <tr class="searchable-row"><td class="indication-cell">I</td><td>Stage 1–2</td><td>0</td><td>0</td><td>0</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">II</td><td>Stage 1–3</td><td>Stage 1</td><td>Stage 1</td><td>1</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">III</td><td>Stage 2–3</td><td>Stage 2–4</td><td>Stage 2–3</td><td>2</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">IV</td><td>Stage 2–4</td><td>Stage 2–4</td><td>Stage 2–4</td><td>3</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 class="id-subhead">【表九】1994 Consensus Grading (Przepiorka)</h3>
            <div class="table-wrap">
              <table class="clinical-table compact">
                <thead><tr><th>Grade</th><th>Skin</th><th>Liver</th><th>Gut</th></tr></thead>
                <tbody>
                  <tr class="searchable-row"><td class="indication-cell">I</td><td>Stage 1–2</td><td>0</td><td>0</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">II</td><td>Stage 3 <em>or</em></td><td>Stage 1 <em>or</em></td><td>Stage 1</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">III</td><td>—</td><td>Stage 2–3 <em>or</em></td><td>Stage 2–4</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">IV</td><td>Stage 4 <em>or</em></td><td>Stage 4</td><td>—</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-gvhd-chronic",
      `<div class="id-tab-inner">
        <h3 class="id-subhead">【表十】Chronic GVHD Overall Grading（Score 0 無 / 1 輕 / 2 中 / 3 重）</h3>
        <div class="table-wrap" style="margin-bottom: 18px;">
          <table class="clinical-table compact">
            <thead><tr><th>侵犯器官數</th><th>Mild cGVHD</th><th>Moderate cGVHD</th><th>Severe cGVHD</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">1 organ or site</td><td>Score 1</td><td>Score 2</td><td>Score 3</td></tr>
              <tr class="searchable-row"><td class="indication-cell">2 organs or sites</td><td>Score 1</td><td>Score 2</td><td>Score 3</td></tr>
              <tr class="searchable-row"><td class="indication-cell">≥ 3 organs</td><td>—</td><td>Score 1</td><td>Score 3</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Lung involvement</td><td>—</td><td>Score 1</td><td>Score 2</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="id-subhead">【表十一】Chronic GVHD 各器官臨床表現 (NIH Consensus)</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th style="width: 16%">器官</th><th style="width: 42%">足夠診斷 cGVHD 的徵兆 (Diagnostic)</th><th style="width: 42%">特殊徵兆（亦可見於其他疾病，需排除感染／腫瘤）</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">Skin</td><td>Poikiloderma、Lichen planus-like、Sclerotic、Morphea-like、Lichen sclerosus-like</td><td>Depigmentation</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Nails / Hair</td><td>—</td><td>指甲變形/縱嵴/甲離/翼狀贅肉/對稱掉甲；新發生疤痕或非疤痕性掉髮、鱗屑丘疹</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Mouth</td><td>Lichen-type、Hyperkeratotic plaques、硬化致張口受限</td><td>口乾、黏液囊腫、黏膜萎縮、偽膜*、潰瘍*</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Eyes</td><td>—</td><td>新發乾眼/砂礫感/眼痛<sup>Δ</sup>、瘢痕性結膜炎、乾燥性角結膜炎<sup>Δ</sup></td></tr>
              <tr class="searchable-row"><td class="indication-cell">Genitalia</td><td>Lichen planus-like、陰道疤痕或狹窄</td><td>糜爛*、裂傷*、潰瘍*</td></tr>
              <tr class="searchable-row"><td class="indication-cell">GI tract</td><td>食道蹼 (Esophageal web)、上至中三分之一食道狹窄*</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Lung</td><td>肺切片確診之 Bronchiolitis obliterans (BO)</td><td>以 PFTs 與影像學診斷之 Bronchiolitis obliterans<sup>Δ</sup></td></tr>
              <tr class="searchable-row"><td class="indication-cell">Muscles / Joints</td><td>Fasciitis、硬化所致關節僵硬或攣縮</td><td>Myositis or polymyositis<sup>Δ</sup></td></tr>
            </tbody>
          </table>
        </div>
        <p class="muted-note" style="margin-top: 6px;">*需排除感染、惡性腫瘤或其他原因；<sup>Δ</sup>需配合切片或影像學報告才能診斷 cGVHD。</p>
      </div>`
    );
  }

  // 5. CAR-T & 雙特異性抗體 (#sec-cart-bsab)
  function renderCartAndBsab() {
    setHtml(
      "tab-cb-cart",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">台灣核准 CAR-T (Kymriah® / Tisagenlecleucel)</div>
            <ul class="guideline-list">
              <li><strong>健保給付：</strong>(1) ≤ 25 歲難治／移植後復發／≥2 次復發之 <strong>B-ALL</strong>；(2) ≥2 線治療後復發／難治之成人 <strong>DLBCL</strong>。（另有 FL 三線核准）</li>
              <li><strong>申請前確認：</strong>2 年內無自體免疫疾病與併發惡性腫瘤；抽血（ALT, T-bil, Cr, HBsAg, Anti-HBc, Anti-HBs, Anti-HCV, HIV）、心臟超音波、腫瘤 <strong>CD19+</strong> 證據。</li>
              <li><strong>收集淋巴球門檻：</strong><code>ANC ≥ 1000</code>、<code>ALC ≥ 100</code>、<code>Hb ≥ 8.0</code>、<code>Plt ≥ 50,000</code>。</li>
              <li><strong>LD 化療 (FC)：</strong>Fludarabine + Cyclophosphamide，與 CAR-T 回輸<strong>至少間隔 2 天</strong>（若超過 4 週須重做 LD）。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">Leukapheresis 前藥物 Washout Period</div>
            <ul class="guideline-list">
              <li><strong>≥ 6 個月：</strong>Alemtuzumab、ATG。</li>
              <li><strong>12 週：</strong>Allogeneic cell therapy、Bendamustine、Fludarabine。</li>
              <li><strong>8 週：</strong>Clofarabine、T-cell lytic agents；<strong>4 週：</strong>DLI、Pegylated asparaginase。</li>
              <li><strong>14 天：</strong>全身性化療、GVHD 藥物 (CNI)、長效 G-CSF、Imatinib/Dasatinib/Ponatinib、Blinatumomab (1–2 週)。</li>
              <li><strong>7 天：</strong>IT-MTX、治療劑量類固醇 (Dexamethasone)、Lenalidomide；<strong>5 天：</strong>短效 G-CSF、Nilotinib；<strong>3 天：</strong>Hydroxyurea。</li>
              <li><strong>Bridging → LD 間隔：</strong>HD chemo 3–4w、IT 1w、R/T 1w (肺 2w)、短效抗癌藥/TKI 3d。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">ASTCT CRS &amp; ICANS 分級與處置原則（先做 Septic work-up 排除感染）</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th>Grade</th><th>ASTCT CRS (主要看體溫 ≥38°C、血壓、血氧；Median 2–7d)</th><th>ICANS (ICE 10 分評分；Median 4–10d)</th></tr></thead>
            <tbody>
              <tr class="searchable-row">
                <td class="indication-cell">Grade 1</td>
                <td>BT ≥ 38°C，無低血壓、無缺氧 → 支持治療；若持續 &gt;3 天無改善考慮 <strong>Tocilizumab 8 mg/kg</strong> (max 800 mg)</td>
                <td>ICE <strong>7–9 分</strong>，可自發性清醒 → 密切監測、EEG/MRI/LP 鑑別（合併 Gr1 CRS 給 Steroid 非 Tocilizumab）</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell">Grade 2</td>
                <td>低血壓（不需升壓藥）及/或 缺氧（≤6 L/min NC 或 blow-by）→ <strong>Tocilizumab 8 mg/kg</strong> + 考慮 <strong>Dexamethasone 10 mg IV Q6H</strong></td>
                <td>ICE <strong>3–6 分</strong>，聲音喚醒 → 轉 ICU 考量、<strong>Dexamethasone 10 mg IV Q6H 1–3 天</strong>、抗癲癇藥</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell">Grade 3</td>
                <td>低血壓（需 1 種升壓藥 ± Vasopressin）及/或 缺氧（&gt;6 L/min, 面罩, NRM）→ 轉 ICU、<strong>Tocilizumab + Dexa 10–20 mg IV Q6H</strong></td>
                <td>ICE <strong>0–2 分</strong>，觸覺喚醒／短暫癲癇／局部腦水腫 → <strong>轉 ICU</strong>、<strong>Dexa 10 mg Q6H → 惡化改 Methylprednisolone 1g/d</strong></td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell">Grade 4</td>
                <td>需多種升壓藥及/或 正壓呼吸器 (CPAP/BiPAP/插管) → <strong>Methylprednisolone 1000 mg/d × 3d</strong>（若未併 ICANS 可重複 Tocilizumab）</td>
                <td>ICE 0 無法喚醒／重積性癲癇 (&gt;5m)／瀰漫腦水腫 → <strong>Methylprednisolone 1g/d</strong>、降腦壓、難治考慮 <strong>Anakinra / Siltuximab</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="muted-note" style="margin-top: 6px;">ICE 評分（10 分）：定向力（年/月/城市/醫院 4 分）+ 命名 3 物（3 分）+ 遵從指令（1 分）+ 寫完整句子（1 分）+ 從 100 倒數減 10（1 分）。</p>
      </div>`
    );

    setHtml(
      "tab-cb-iechs",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">IEC-HS (HLH-like Syndrome) 定義與治療</div>
            <ul class="guideline-list">
              <li><strong>必備條件：</strong>Ferritin 上升（<strong>&gt; 2 × ULN</strong> 或較基準快速上升），常於 CRS 緩解後或惡化時出現。</li>
              <li><strong>常見表現：</strong>肝指數 <strong>&gt; 5 × ULN</strong>、低纖維蛋白原（<strong>&lt; 150 mg/dL</strong>）、骨髓/組織吞噬血球現象、新發生或惡化之血球低下。</li>
              <li><strong>階梯治療：</strong>1st line <strong>Anakinra ± Corticosteroids</strong> → 2nd line 調高 Anakinra + 加 <strong>Ruxolitinib</strong> → 3rd line 加 Ruxolitinib / 低劑量 Etoposide / Emapalumab。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">ICAHT 分級 &amp; CAR-HEMATOTOX 評分</div>
            <ul class="guideline-list">
              <li><strong>Early ICAHT (D0–30)：</strong>Gr1 ANC ≤500 &lt;7d；Gr2 7–13d；Gr3 ≥14d 或 ≤100 ≥7d；Gr4 從未 &gt;500 或 ≤100 ≥14d。（Late ICAHT D+30 後依 ANC ≤1500 / ≤1000 / ≤500 / ≤100 分 1–4 級）。</li>
              <li><strong>CAR-HEMATOTOX（LD 前 5 天計分）：</strong>Plt（75–175k: 1分, &lt;75k: 2分）、ANC（≤1200: 1分）、Hb（≤9: 1分）、CRP（≥3.0: 1分）、Ferritin（650–2000: 1分, &gt;2000: 2分）。</li>
              <li><strong>風險應用：</strong><strong>≥ 2 分為 High risk</strong>，可考慮於 <strong>Day +2</strong> 提早預防性給予 G-CSF；若 ≥ Gr3 需做 Tier 1/2 workup（含病毒 PCR、骨髓檢查、必要時 Boost 或 TPO agonist）。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">CAR-T 感染時序 &amp; Hypogammaglobulinemia 處置</h3>
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">各階段常見感染</div>
            <ul class="guideline-list">
              <li><strong>Phase 1 (D0–28, Neutropenia/CRS)：</strong>細菌菌血症、<em>C. difficile</em>、肺炎、HSV/VZV、呼吸道病毒、<em>Candida</em>、Mold。</li>
              <li><strong>Phase 2 (D28–90)：</strong>細胞與體液免疫受損 → 呼吸道病毒、<em>Aspergillus</em>、<strong>PJP</strong>。</li>
              <li><strong>Phase 3 (&gt;D90)：</strong>持續 B-cell aplasia / 低球蛋白血症 → 莢膜菌肺炎、呼吸道病毒、PJP。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">Hypogammaglobulinemia IVIG 建議</div>
            <ul class="guideline-list">
              <li><strong>Serum IgG ≤ 400 mg/dL：</strong>考慮補充 <code>IVIG 400–500 mg/kg</code>。</li>
              <li><strong>Serum IgG 400–600 mg/dL：</strong>若有嚴重或反覆感染（尤其細菌性）考慮補充 IVIG。</li>
              <li><strong>Serum IgG &gt; 600 mg/dL：</strong>若嚴重/反覆感染，檢查 IgG/IgM/IgA 亞型、B 細胞數與特定抗體效價。</li>
            </ul>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-cb-bsab",
      `<div class="id-tab-inner">
        <p class="muted-note" style="margin-bottom: 12px;">Bispecific Antibodies 同時結合 T 細胞 (CD3) 與腫瘤抗原：<strong>Glofitamab / Epcoritamab</strong> (CD3×CD20, B-NHL)、<strong>Blinatumumab</strong> (CD3×CD19, ALL)、<strong>Elranatamab</strong> (CD3×BCMA, MM)。</p>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th>藥物</th><th>Grade 1</th><th>Grade 2</th><th>Grade 3</th><th>Grade 4 / 特殊停藥</th></tr></thead>
            <tbody>
              <tr class="searchable-row">
                <td class="indication-cell">Glofitamab<br /><span class="muted-note">CRS</span></td>
                <td>支持療法；若發燒 ≥2 天考慮 Tocilizumab 8 mg/kg</td>
                <td><strong>Tocilizumab 8 mg/kg Q8H</strong> (max 4 doses) + <strong>Dexa 10 mg IV Q6H</strong></td>
                <td>同 Gr2 或 Methylprednisolone 2 mg/kg Q6H；難治考慮 Anakinra</td>
                <td><strong>永久停藥</strong> + Tocilizumab + Dexa 10 mg IV Q6H</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell">Epcoritamab<br /><span class="muted-note">CRS (Median D15)</span></td>
                <td>支持療法；高風險考慮 Tocilizumab ± Dexa 10–20 mg/d</td>
                <td><strong>Tocilizumab 8 mg/kg Q8H</strong> (max 2 doses/24h) + 強烈建議 Dexa 10–20 mg/d</td>
                <td>Tocilizumab + Dexa 10 mg IV Q6H；難治給 Methylpred 1g/d</td>
                <td><strong>永久停藥</strong> + Tocilizumab + Dexa 10 mg IV Q6H</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell">Epcoritamab<br /><span class="muted-note">ICANS (Median D16.5)</span></td>
                <td>非鎮靜抗癲癇藥 + Dexa 10 mg IV Q12H (up to 20 mg)</td>
                <td>Dexa 10–20 mg IV Q12H 至緩解</td>
                <td><strong>永久停藥</strong> + Dexa 10–20 mg IV Q6H（難治 Methylpred 1g/d）</td>
                <td><strong>永久停藥</strong> + Dexa 10–20 mg IV Q6H（難治 Methylpred 1g/d）</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell">Blinatumumab<br /><span class="muted-note">CRS / ICANS</span></td>
                <td>CRS/ICANS 皆 N（支持性退燒止痛）</td>
                <td>CRS 高風險考慮類固醇；ICANS 支持治療</td>
                <td><strong>暫停至緩解</strong> + <strong>Dexa 8 mg IV Q8H × 3d</strong>（後 4 天 taper）；ICANS 癲癇加抗癲癇藥</td>
                <td><strong>永久停藥</strong> + Dexa 8 mg IV Q8H（<strong>發生 &gt;1 次癲癇亦永久停藥</strong>）</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`
    );
  }

  // 6. 疾病個論 (#sec-diseases — 8 個小標籤)
  function renderDiseases() {
    setHtml(
      "tab-dis-flow",
      `<div class="id-tab-inner">
        <h3 class="id-subhead">【表十二】Flow Cytometry Immunophenotype 記憶表</h3>
        <div class="table-wrap" style="margin-bottom: 16px;">
          <table class="clinical-table compact">
            <thead><tr><th>Lineage</th><th>正常細胞 Markers（Loss 或 Gain 皆屬 Aberrant markers，須註記）</th><th>記憶口訣</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">Myeloid</td><td><strong>MPO</strong>, CD13, CD33, CD11b, CD14, CD15, CD61；Glycophorin A, CD71, CD117 (紅血球)；CD41, CD61 (巨核球)</td><td><strong>13, 33</strong></td></tr>
              <tr class="searchable-row"><td class="indication-cell">Monocyte</td><td>CD11c, CD14, CD64</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">B cell</td><td>CD79a, CD22, <strong>CD19</strong>, CD20, CD10, Cμ, sIg</td><td><strong>10, 20, 19</strong></td></tr>
              <tr class="searchable-row"><td class="indication-cell">T cell</td><td>CD7, CD2, CD5, <strong>CD3</strong>, CD4, CD8</td><td><strong>2–8 沒有 6</strong></td></tr>
              <tr class="searchable-row"><td class="indication-cell">NK / Myeloma / Blast</td><td>NK: CD2, CD3, CD7, CD56 ｜ Myeloma: <strong>CD38, CD138</strong> ｜ Blast: HLA-DR, CD34, CD117, TdT</td><td>—</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="id-subhead">【表十三 &amp; 十四】各疾病診斷必寫項目與療效評估標準</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th>診斷</th><th>分類 / 分期與預後必寫</th><th>Response Criteria</th><th>Status 評估重點</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">APL / AML</td><td>FAB M0–M7 + 2022 WHO/ICC；初始 WBC（APL &gt;1 萬、non-M3 &gt;10 萬高風險）；Cytogenetics + Gene mutations + ELN 2022</td><td>ELN 2019 / ELN 2022</td><td>CR: BM blast &lt; 5%</td></tr>
              <tr class="searchable-row"><td class="indication-cell">MDS</td><td>2022 WHO/ICC + Cytogenetics + Gene mutations + IPSS-R / IPSS-M + 輸血依賴程度</td><td>IWG-2023</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">MPN</td><td>2022 WHO/ICC + Hemogram + Symptoms + 基因突變 + MIPSS-PV/ET 或 DIPSS/MIPSS70</td><td>ELN/IWG-MRT 2013</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">ALL / CML</td><td>ALL: B/T + Ph + Cytogenetics + BCR-ABL1 ｜ CML: CP/AP/BP + Cytogenetics + BCR-ABL1 mutation</td><td>ELN 2023 / ELN 2022</td><td>CR: BM blast &lt; 5%</td></tr>
              <tr class="searchable-row"><td class="indication-cell">HL / NHL / CLL</td><td>B/T/NK + Ann Arbor/Lugano + R-IPI/NCCN-IPI, GCB/non-GCB (DLBCL), FLIPI, PIT, PINK-E</td><td>Lugano 2014 / iwCLL 2018</td><td>CR: LN &lt;1.5cm 或 PET(−)；PR: SPD ↓&gt;50%</td></tr>
              <tr class="searchable-row"><td class="indication-cell">MM / WM</td><td>M-protein type + IMWG + ISS / DSS 分期 + 染色體風險</td><td>IMWG 2016 / IWWM-11</td><td>參考 MM sCR / CR / VGPR / PR</td></tr>
            </tbody>
          </table>
        </div>
        <p class="muted-note" style="margin-top: 8px;">※ 各類預後評分計算可參考 <a href="http://bloodref.com" target="_blank" rel="noopener noreferrer" class="ext-link">bloodref.com ↗</a>；曾接受移植者診斷須註明移植種類（Auto/Allo/Syngeneic）、捐贈者（Sib/MUD/Haplo）、Conditioning（MAC/RIC）、來源與 D0 日期。</p>
      </div>`
    );

    setHtml(
      "tab-dis-aml",
      `<div class="id-tab-inner">
        <h3 class="id-subhead">【表十五-1】FAB Classification of AML</h3>
        <div class="table-wrap" style="margin-bottom: 16px;">
          <table class="clinical-table compact">
            <thead><tr><th>Subtype</th><th>MPO / CAE</th><th>NSE</th><th>CD13</th><th>CD33</th><th>Glycophorin A</th><th>CD41a</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">M0</td><td>Weak</td><td>−</td><td>+</td><td>+</td><td>−</td><td>−</td></tr>
              <tr class="searchable-row"><td class="indication-cell">M1 / M2 / M3</td><td>+</td><td>−</td><td>+</td><td>+</td><td>−</td><td>−</td></tr>
              <tr class="searchable-row"><td class="indication-cell">M4</td><td>+</td><td>+</td><td>+</td><td>+</td><td>−</td><td>−</td></tr>
              <tr class="searchable-row"><td class="indication-cell">M5</td><td>−</td><td>+</td><td>−</td><td>−</td><td>−</td><td>−</td></tr>
              <tr class="searchable-row"><td class="indication-cell">M6 (Erythroid)</td><td>−</td><td>−</td><td>−</td><td>−</td><td>+</td><td>−</td></tr>
              <tr class="searchable-row"><td class="indication-cell">M7 (Megakaryoblastic)</td><td>−</td><td>−</td><td>−</td><td>−</td><td>−</td><td>+</td></tr>
            </tbody>
          </table>
        </div>

        <h3 class="id-subhead">【表十六】AML 預後分期：ELN 2022（Blood 2022;140:1345）</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th style="width: 20%">Risk Category</th><th>Chromosome / Gene Abnormality</th></tr></thead>
            <tbody>
              <tr class="searchable-row">
                <td class="indication-cell" style="color: var(--teal-text);">Favorable</td>
                <td>t(8;21)(q22;q22.1); <em>RUNX1::RUNX1T1</em> ｜ inv(16) or t(16;16); <em>CBFB::MYH11</em> ｜ Mutated <em>NPM1</em> without <em>FLT3-ITD</em> ｜ bZIP in-frame mutated <em>CEBPA</em></td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell" style="color: var(--amber-text);">Intermediate</td>
                <td>Mutated <em>NPM1</em> with <em>FLT3-ITD</em> ｜ Wild-type <em>NPM1</em> with <em>FLT3-ITD</em> ｜ t(9;11)(p21.3;q23.3); <em>MLLT3::KMT2A</em> ｜ 不屬於 Favorable 或 Adverse 之異常</td>
              </tr>
              <tr class="searchable-row">
                <td class="indication-cell" style="color: var(--danger-text);">Adverse</td>
                <td>t(6;9); <em>DEK::NUP214</em> ｜ t(v;11q23.3); <em>KMT2A</em> rearranged ｜ t(9;22); <em>BCR::ABL1</em> ｜ inv(3) or t(3;3); <em>GATA2, MECOM(EVI1)</em> ｜ t(3q26;v) ｜ −5 or del(5q); −7; −17/abn(17p) ｜ Complex / Monosomal karyotype ｜ Mutated <em>ASXL1, BCOR, EZH2, RUNX1, SF3B1, SRSF2, STAG2, U2AF1, ZRSR2</em> ｜ Mutated <em>TP53</em></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>`
    );

    setHtml(
      "tab-dis-all",
      `<div class="id-tab-inner">
        <p class="muted-note" style="margin-bottom: 12px;">FAB 分類：L1 (small uniform blasts)、L2 (large variable)、L3 (vacuoles / bubble-like = <strong>Burkitt's leukemia/lymphoma</strong>)。</p>
        <div class="id-grid-2">
          <div>
            <h3 class="id-subhead">【表十八】B-ALL Immunophenotyping</h3>
            <div class="table-wrap">
              <table class="clinical-table compact">
                <thead><tr><th>Subtype</th><th>TdT</th><th>CD19</th><th>CD10</th><th>CD20</th><th>Cyto-IgM</th><th>sIg</th></tr></thead>
                <tbody>
                  <tr class="searchable-row"><td class="indication-cell">Pro-B (Early pre-B)</td><td>+</td><td>+</td><td>−</td><td>−</td><td>−</td><td>−</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">Common ALL</td><td>+</td><td>+</td><td>+</td><td>−</td><td>−</td><td>−</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">Pre-B</td><td>+/−</td><td>+</td><td>+/−</td><td>+/−</td><td>+</td><td>−</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">Mature B (Burkitt)</td><td>−</td><td>+</td><td>+</td><td>+</td><td>−</td><td>+</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div>
            <h3 class="id-subhead">T-ALL Immunophenotyping</h3>
            <div class="table-wrap">
              <table class="clinical-table compact">
                <thead><tr><th>Subtype</th><th>TdT</th><th>CD2</th><th>cCD3</th><th>sCD3</th><th>CD5</th><th>CD7</th><th>CD4/8</th><th>CD1a</th></tr></thead>
                <tbody>
                  <tr class="searchable-row"><td class="indication-cell">ETP</td><td>+</td><td>−</td><td>+</td><td>−</td><td>−</td><td>+</td><td>−/+</td><td>−</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">Thymic T</td><td>+</td><td>+</td><td>+</td><td>+</td><td>+</td><td>+</td><td>+</td><td>+</td></tr>
                  <tr class="searchable-row"><td class="indication-cell">Mature T</td><td>−</td><td>+</td><td>+</td><td>+</td><td>+</td><td>+</td><td>任一+</td><td>−</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">【表十九】Adult ALL 預後因子</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th>因子</th><th>Favorable</th><th>Adverse</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">年齡 / WBC</td><td>&lt; 35 歲 / WBC &lt; 30k (T-ALL &lt; 100k)</td><td>&gt; 60 歲 / WBC &gt; 100k</td></tr>
              <tr class="searchable-row"><td class="indication-cell">表型 / 基因 / MRD</td><td>Thymic T-ALL / MRD &lt; 0.01%</td><td>Early T, Pro-B, CD10(−) pre-B, CD20(+) ｜ <em>BCR-ABL1</em> t(9;22), <em>MLL-AF4</em> t(4;11), <em>IKAROS, BAALC, HOX11L2</em> ｜ MRD &gt; 0.01%</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );

    setHtml(
      "tab-dis-cml",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表二十二】ELN 2020 CML 治療里程碑（BCR-ABL1 IS%）</div>
            <ul class="guideline-list">
              <li><strong>3 months：</strong>Optimal <code>≤ 10%</code> ｜ Warning &gt;10% ｜ Failure &gt;10% (若 1–3m 複驗確認)。</li>
              <li><strong>6 months：</strong>Optimal <code>≤ 1%</code> ｜ Warning &gt;1–10% ｜ Failure &gt;10%。</li>
              <li><strong>12 months：</strong>Optimal <code>≤ 0.1% (MMR)</code> ｜ Warning &gt;0.1–1% ｜ Failure &gt;1%。</li>
              <li><strong>Any time：</strong>Optimal ≤0.1%；目標 <strong>TFR (停藥)</strong> 需達 MR4 (≤0.01%)。</li>
              <li><strong>一線標準劑量：</strong>Imatinib 400 QD、Nilotinib 300 BID、Dasatinib 100 QD。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表二十一】BCR::ABL1 突變選藥重點</div>
            <ul class="guideline-list">
              <li><strong>T315I：</strong>Imatinib / Nilotinib / Dasatinib 全抗藥 → 選 <strong>Ponatinib 45 mg QD</strong>（或 Asciminib / Allo-HSCT）。</li>
              <li><strong>Y253H, E255K/V, F359V/C/I：</strong>對 Nilotinib 不佳 → 選 <strong>Dasatinib</strong>。</li>
              <li><strong>V299L, T315A, F317L/V/I/C：</strong>對 Dasatinib 不佳 → 選 <strong>Nilotinib</strong>。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead" style="margin-top: 18px;">各 TKI 常見心肺與代謝不良反應比較</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th>TKI</th><th>主要心肺／代謝不良反應</th><th>需特別注意之族群</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">Imatinib</td><td>鬱血性心衰竭、LV dysfunction、罕見肺毒性</td><td>心臟病或心衰風險者</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Dasatinib</td><td><strong>肺動脈高壓 (PAH)、肋膜積液 (Pleural effusion)</strong>、肺炎、QTc 延長</td><td>原有心肺疾病、QT 延長風險者</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Nilotinib</td><td><strong>QTc 延長、動脈血管阻塞事件</strong>、高血脂、高血糖</td><td>Long QT、高血脂／高血糖、低血鉀／低血鎂（須先矯正）</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Bosutinib</td><td>心肺與血管毒性少見（偶有肋膜積液，主要為腹瀉／肝指數）</td><td>有心血管風險因子者</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Ponatinib</td><td><strong>動脈血管阻塞</strong>、高血壓、心衰竭、心律不整</td><td>高血壓、心衰、心律不整或心肺共病者</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );

    setHtml(
      "tab-dis-mds",
      `<div class="id-tab-inner">
        <div class="id-mini-card searchable-item" style="margin-bottom: 16px;">
          <div class="id-mini-title">【表二十三】2022 WHO vs ICC MDS 分類重點</div>
          <ul class="guideline-list">
            <li><strong>MDS-SF3B1：</strong>WHO 門檻 VAF ≥5%、ICC VAF ≥10%，皆須排除 multi-hit TP53、del(5q)/−7/complex（ICC 亦排除 RUNX1）。</li>
            <li><strong>MDS-biTP53 (WHO) / Mutated TP53 (ICC)：</strong>Two distinct TP53 mutations 或單一突變併 17p LOH / VAF &gt;49–50%。</li>
            <li><strong>Increased blasts：</strong>WHO 分為 MDS-IB1 (BM 5–9%)、MDS-IB2 (BM 10–19%)、MDS-f (合併纖維化)；ICC 將 10–19% 歸為 <strong>MDS/AML</strong>。</li>
          </ul>
        </div>

        <h3 class="id-subhead">【表二十四-1】IPSS-R 預後評分表 (Blood 2012;120:2454)</h3>
        <div class="table-wrap" style="margin-bottom: 14px;">
          <table class="clinical-table compact">
            <thead><tr><th>指標</th><th>0</th><th>0.5</th><th>1.0</th><th>1.5</th><th>2.0</th><th>3.0</th><th>4.0</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">Cytogenetics</td><td>Very good</td><td>—</td><td>Good</td><td>—</td><td>Intermediate</td><td>Poor</td><td>Very poor</td></tr>
              <tr class="searchable-row"><td class="indication-cell">BM blast (%)</td><td>≤ 2</td><td>—</td><td>2–5</td><td>—</td><td>5–10</td><td>&gt; 10</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Hb (g/dL)</td><td>≥ 10</td><td>—</td><td>8–10</td><td>&lt; 8</td><td>—</td><td>—</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">Plt (10³/μL)</td><td>≥ 100</td><td>50–100</td><td>&lt; 50</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
              <tr class="searchable-row"><td class="indication-cell">ANC (10³/μL)</td><td>≥ 0.8</td><td>&lt; 0.8</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">IPSS-R 染色體分組</div>
            <ul class="guideline-list">
              <li><strong>Very good：</strong>−Y, del(11q) ｜ <strong>Good：</strong>Normal, del(5q), del(12p), del(20q), double incl. del(5q)</li>
              <li><strong>Intermediate：</strong>del(7q), +8, +19, i(17q), any other single/double</li>
              <li><strong>Poor：</strong>−7, inv(3)/t(3q)/del(3q), double incl. −7, complex (3 abn.) ｜ <strong>Very poor：</strong>Complex (&gt; 3 abn.)</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表二十四-2】IPSS-M (<a href="https://mds-risk-model.com/" target="_blank" rel="noopener noreferrer" class="ext-link">mds-risk-model.com ↗</a>)</div>
            <p>納入分子基因突變分 6 組（中位 OS）：Very Low (10.6y) / Low (6.0y) / Mod Low (4.6y) / Mod High (2.8y) / High (1.7y) / Very High (1.0y)。</p>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-dis-nhl",
      `<div class="id-tab-inner">
        <div class="id-grid-2" style="margin-bottom: 16px;">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表二十五】Ann Arbor / Lugano 分期</div>
            <ul class="guideline-list">
              <li><strong>Stage I：</strong>單一淋巴結區或單一結外器官 (IE)。</li>
              <li><strong>Stage II：</strong>橫膈膜同側 ≥ 2 區淋巴結（或單一結外 + 同側淋巴結）。</li>
              <li><strong>Stage III：</strong>橫膈膜兩側皆有侵犯（或併脾臟 IIIS）。</li>
              <li><strong>Stage IV：</strong>瀰漫性結外器官侵犯，或侵犯<strong>骨髓 (M)、肝 (H)、肺 (L)、肋膜 (P)、CSF</strong>。</li>
              <li><strong>字尾：</strong>A 無症狀 / B 發燒&gt;38°C、盜汗、6月體重降&gt;10% / X Bulky (&gt;10 cm 或 CXR &gt;1/3 胸寬)。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">DLBCL Hans Criteria &amp; 預後評分 (IPI / R-IPI / FLIPI)</div>
            <ul class="guideline-list">
              <li><strong>Hans Criteria：</strong><code>CD10+</code> → GCB；<code>CD10− / Bcl6−</code> → Non-GCB；<code>CD10− / Bcl6+ / MUM1−</code> → GCB；<code>MUM1+</code> → Non-GCB。</li>
              <li><strong>IPI / R-IPI 5 因子：</strong>Age &gt;60、Stage III/IV、≥2 結外侵犯、ECOG ≥2、LDH 上升（R-IPI 4yr OS: 0 分 94% / 1–2 分 79% / 3–5 分 55%）。</li>
              <li><strong>NCCN-IPI：</strong>Age 分級 (1–3 分)、LDH 比值 (1–2 分)、Stage 3–4、特定結外 (BM/CNS/Liver/GI/Lung)、ECOG ≥2。</li>
              <li><strong>FLIPI (5 因子)：</strong>Age &gt;60、Stage III/IV、Hb &lt;12、LDH↑、Nodal sites ≥5（FLIPI-2 改用 B2M↑、BM+、LN &gt;6cm）。</li>
            </ul>
          </div>
        </div>

        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">GELF Criteria（Follicular Lymphoma 低負荷觀察條件）</div>
            <p>全部符合可僅觀察：LDH 與 B2M 正常、最大腫塊 &lt;7 cm、≤3 處腫大且皆 &lt;3 cm、無漿液腔積液、無器官壓迫、脾臟 &lt;16 cm、血球正常 (Hb &gt;10, ANC &gt;1.5k, Plt &gt;100k)、循環腫瘤細胞 &lt;5k/μL。</p>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表三十】NHL Response Criteria</div>
            <ul class="guideline-list">
              <li><strong>CR：</strong>FDG-avid 者 PET 轉陰（可留殘餘腫塊）；非 avid 者淋巴結縮至正常、肝脾正常、骨髓陰性。</li>
              <li><strong>PR：</strong>SPD 下降 <strong>≥ 50%</strong> 且無新病灶。</li>
              <li><strong>PD / Relapse：</strong>新病灶 &gt;1.5 cm 或 SPD 較 nadir 上升 <strong>≥ 50%</strong>。</li>
            </ul>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-dis-cll",
      `<div class="id-tab-inner">
        <div class="id-grid-2">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表三十一】Modified Rai &amp; Binet 分期</div>
            <ul class="guideline-list">
              <li><strong>Rai 0 (Low)：</strong>僅血液／骨髓淋巴球增多。</li>
              <li><strong>Rai I–II (Int)：</strong>I + 淋巴結腫大；II + 肝／脾腫大。</li>
              <li><strong>Rai III–IV (High)：</strong>III + 貧血 (Hb &lt;11 g/dL)；IV + 血小板低下 (Plt &lt;100k/μL)。</li>
              <li><strong>Binet：</strong>A ≤2 區淋巴組織腫大；B ≥3 區；C 貧血 (Hb &lt;10) 或 Plt &lt;100k。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表三十二】CLL-IPI &amp; 2018 iwCLL 治療適應症</div>
            <ul class="guideline-list">
              <li><strong>CLL-IPI 計分：</strong>del(17p)/<em>TP53</em> (<strong>4分</strong>)、β₂-MG &gt;3.5 (2分)、Unmutated <em>IGHV</em> (2分)、Rai 1–4 (1分)、Age &gt;65 (1分)。</li>
              <li><strong>iwCLL 治療指徵：</strong>巨大淋巴結 (≥10 cm)、脾腫大 (≥6 cm)、B symptoms、淋巴球倍增時間 &lt;6 個月（或 2 個月增 ≥50%）、進行性骨髓衰竭 (Hb &lt;10 / Plt &lt;100k)、難治自體免疫血球低下。</li>
              <li><strong>一線選藥：</strong>有 <strong>TP53 disruption</strong> → BTKi (Acalabrutinib/Zanubrutinib) ± Obinutuzumab；無 TP53 → Fit/Unfit 可選 Venetoclax+Obinutuzumab 或 BTKi（Unmutated IGHV Fit 亦可考慮 Ibrutinib+Venetoclax）。</li>
            </ul>
          </div>
        </div>
      </div>`
    );

    setHtml(
      "tab-dis-mm",
      `<div class="id-tab-inner">
        <div class="id-grid-2" style="margin-bottom: 16px;">
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">SLiM-CRAB 診斷標準 &amp; 院內篩檢開單提醒</div>
            <ul class="guideline-list">
              <li><strong>Clonal plasma cells：</strong>BM plasma cells ≥ 10% 或切片證實 Plasmacytoma。</li>
              <li><strong>Myeloma-defining events (7 項)：</strong><strong>C</strong>alcium (&gt;2.75 mmol/L)、<strong>R</strong>enal (Cr &gt;177 μmol/L 或 CrCl &lt;40)、<strong>A</strong>nemia (Hb &lt;10)、<strong>B</strong>one lesions (≥1 osteolytic ≥5 mm)、<strong>S</strong>ixty (BM ≥60%)、<strong>Li</strong>ght chain ratio (involved/uninvolved ≥100 且 involved ≥100 mg/L)、<strong>M</strong>RI (&gt;1 focal lesion ≥5 mm)。</li>
              <li><strong>院內「多發性骨髓瘤篩檢」套餐開單注意：</strong><strong>IFE 須開立兩筆（血液 + 尿液）</strong>；<code>Quantitation of kappa &amp; lambda</code> 檢體選<strong>尿液</strong>；<code>free light chains</code> 檢體選<strong>血液</strong>。</li>
            </ul>
          </div>
          <div class="id-mini-card searchable-item">
            <div class="id-mini-title">【表三十三～三十五】分類與預後風險</div>
            <ul class="guideline-list">
              <li><strong>MGUS：</strong>M-protein &lt;3 g/dL、BM &lt;10%、無 MDE；<strong>SMM：</strong>M-protein ≥3 g/dL (或尿 ≥500 mg/24h) 且/或 BM 10–60%、無 MDE；<strong>Active MM：</strong>BM ≥10% + MDE。</li>
              <li><strong>ISS 分期：</strong>I (Alb ≥3.5 且 β₂-MG &lt;3.5, 5yr OS 66%) ｜ II (45%) ｜ III (β₂-MG &gt;5.5, 18%)。</li>
              <li><strong>染色體風險：</strong><strong>High</strong> (del(17p), t(14;16), t(14;20), LDH ≥2×ULN) ｜ <strong>Intermediate</strong> (t(4;14), gain(1q)) ｜ <strong>Standard</strong> (Trisomies, t(11;14), t(6;14))。</li>
            </ul>
          </div>
        </div>

        <h3 class="id-subhead">【表三十六】IMWG Response Criteria 摘要</h3>
        <div class="table-wrap">
          <table class="clinical-table compact">
            <thead><tr><th style="width: 18%">Category</th><th>Criteria</th></tr></thead>
            <tbody>
              <tr class="searchable-row"><td class="indication-cell">sCR</td><td>CR + Normal SFLC ratio + IHC/Flow 骨髓無單株漿細胞</td></tr>
              <tr class="searchable-row"><td class="indication-cell">CR</td><td>血清與尿液 IFE 陰性 + 軟組織漿細胞瘤消失 + BM plasma cells ≤ 5%</td></tr>
              <tr class="searchable-row"><td class="indication-cell">VGPR</td><td>僅 IFE 陽性（電泳測不出），或血清 M-protein ↓ ≥ 90% 且 24h 尿 M-protein ↓ &gt; 90%（或 &lt; 100 mg/24h）</td></tr>
              <tr class="searchable-row"><td class="indication-cell">PR</td><td>血清 M-protein ↓ ≥ 50% 且 24h 尿 ↓ ≥ 90%（或 &lt; 200 mg/24h）且漿細胞瘤體積 ↓ ≥ 50%</td></tr>
              <tr class="searchable-row"><td class="indication-cell">PD / Clinical Relapse</td><td>M-protein 較低點上升 ≥ 25%（血清 &gt; 5 g/L / 尿 &gt; 200 mg/24h）、新骨病灶/漿細胞瘤、高血鈣、貧血 (Hb ↓ &gt; 2) 或腎惡化</td></tr>
            </tbody>
          </table>
        </div>
      </div>`
    );
  }

  renderWardRoutine();
  renderChemoAndProc();
  renderDutySurvival();
  renderGvhd();
  renderCartAndBsab();
  renderDiseases();
})();
