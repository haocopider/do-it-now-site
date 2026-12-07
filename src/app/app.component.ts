import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <header class="site-header">
      <a class="brand" href="#" aria-label="Do It Now - Trang chủ">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <path d="M8 16.5 13.2 22 24 10" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span>do it <strong>now</strong></span>
      </a>
      <nav class="main-nav" aria-label="Điều hướng chính">
        <a href="#tinh-nang">Tính năng</a>
        <a href="#cach-hoat-dong">Cách hoạt động</a>
        <a href="#cai-dat">Cài đặt</a>
      </nav>
      <a class="header-cta" href="#cai-dat">Bắt đầu ngay <span aria-hidden="true">↗</span></a>
    </header>

    <main>
      <section class="hero section-wrap">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span> Làm chủ tài chính, theo cách của bạn</div>
          <h1>Tiền của bạn.<br><span>Câu chuyện</span> của bạn.</h1>
          <p class="hero-description">
            Mỗi khoản thu chi đều có ý nghĩa. Ghi lại dễ dàng, nhìn rõ dòng tiền và tiến gần hơn tới những điều bạn mong muốn.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#tinh-nang">Khám phá ứng dụng <span aria-hidden="true">↗</span></a>
            <a class="button button-quiet" href="#cai-dat"><span class="play-icon" aria-hidden="true">▶</span> Cách cài đặt</a>
          </div>
          <div class="social-proof">
            <div class="avatar-stack" aria-hidden="true"><span>🌿</span><span>☀️</span><span>🌷</span></div>
            <p><strong>Mỗi ngày một chút</strong><br>thói quen tốt, tương lai vững vàng</p>
          </div>
        </div>

        <div class="hero-art" aria-label="Minh họa bảng theo dõi chi tiêu">
          <div class="art-orbit orbit-one"></div>
          <div class="art-orbit orbit-two"></div>
          <div class="floating-note note-top"><span class="note-icon income-icon">↙</span><span><small>Khoản thu</small><strong>+ 2.500.000đ</strong></span></div>
          <div class="phone-card">
            <div class="phone-top"><span class="phone-greeting">Xin chào, An 👋</span><span class="more-dots">•••</span></div>
            <p class="balance-label">Số dư tháng này</p>
            <div class="balance">12.480.000<span>đ</span></div>
            <div class="balance-change"><span>↗ 8,2%</span> so với tháng trước</div>
            <div class="chart-heading"><strong>Dòng tiền</strong><span>Tuần này⌄</span></div>
            <div class="chart">
              <div class="chart-grid"></div>
              <svg viewBox="0 0 280 100" preserveAspectRatio="none" aria-label="Biểu đồ dòng tiền tăng dần">
                <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7c9f69" stop-opacity=".24"/><stop offset="1" stop-color="#7c9f69" stop-opacity="0"/></linearGradient></defs>
                <path d="M0 76 C22 74 25 52 48 59 S76 77 96 53 S127 44 143 52 S167 38 187 42 S214 20 232 32 S257 8 280 15 V100 H0Z" fill="url(#chartFill)"/>
                <path d="M0 76 C22 74 25 52 48 59 S76 77 96 53 S127 44 143 52 S167 38 187 42 S214 20 232 32 S257 8 280 15" fill="none" stroke="#688c58" stroke-width="3" stroke-linecap="round"/>
                <circle cx="232" cy="32" r="4" fill="#fff" stroke="#688c58" stroke-width="3"/>
              </svg>
              <div class="chart-labels"><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span></div>
            </div>
            <div class="recent-title"><strong>Gần đây</strong><span>Xem tất cả</span></div>
            <div class="transaction"><span class="transaction-icon food">🥑</span><span class="transaction-name">Đi chợ<small>Hôm nay, 09:42</small></span><strong>- 185.000đ</strong></div>
            <div class="transaction"><span class="transaction-icon salary">✨</span><span class="transaction-name">Lương tháng<small>Hôm nay, 08:15</small></span><strong class="positive">+ 8.000.000đ</strong></div>
          </div>
          <div class="floating-note note-bottom"><span class="goal-ring">✓</span><span><small>Mục tiêu du lịch</small><strong>Đạt 68% rồi!</strong></span><span class="sparkle">✳</span></div>
          <span class="decor decor-star" aria-hidden="true">✳</span>
          <span class="decor decor-leaf" aria-hidden="true">✿</span>
        </div>
        <a class="scroll-cue" href="#tinh-nang"><span></span> Cuộn để khám phá</a>
      </section>

      <section class="intro-strip" aria-label="Thông điệp ứng dụng">
        <span>Rõ ràng từng khoản</span><i>✳</i><span>Chủ động mỗi ngày</span><i>✳</i><span>An tâm tương lai</span><i>✳</i>
      </section>

      <section class="features section-wrap" id="tinh-nang">
        <div class="section-heading">
          <div class="eyebrow">MỌI THỨ BẠN CẦN, GỌN TRONG MỘT CHỖ</div>
          <h2>Nhẹ nhàng với tiền.<br><span>Vững vàng với đời.</span></h2>
          <p>Không cần bảng tính phức tạp. Chỉ cần vài thao tác mỗi ngày để hiểu rõ tài chính của mình.</p>
        </div>
        <div class="feature-grid">
          <article class="feature-card feature-entry">
            <div class="feature-visual entry-visual">
              <span class="visual-caption">THU CHI HÔM NAY</span>
              <div class="mini-entry"><span class="mini-icon mint">☕</span><span>Cà phê sáng<small>Ăn uống</small></span><strong>- 45.000đ</strong></div>
              <div class="mini-entry"><span class="mini-icon peach">🚌</span><span>Đi làm<small>Di chuyển</small></span><strong>- 15.000đ</strong></div>
              <div class="mini-entry"><span class="mini-icon lilac">💼</span><span>Thu nhập thêm<small>Công việc</small></span><strong class="positive">+ 350.000đ</strong></div>
              <div class="add-entry">＋ <span>Thêm giao dịch</span></div>
            </div>
            <div class="feature-copy"><span class="feature-number">01 / GHI LẠI</span><h3>Thu chi, trong một chạm</h3><p>Ghi nhanh khoản thu và chi hằng ngày, phân loại rõ ràng để không bỏ sót bất kỳ đồng nào.</p></div>
          </article>

          <article class="feature-card feature-chart">
            <div class="feature-visual chart-visual">
              <div class="visual-topline"><span>Chi tiêu tháng này</span><span>Tháng 6 ⌄</span></div>
              <div class="chart-total">8.240.000đ <small>↘ 12% tháng trước</small></div>
              <div class="bar-chart" aria-label="Biểu đồ chi tiêu theo tuần">
                <div class="bar-column"><i style="height: 43%"></i><small>T1</small></div>
                <div class="bar-column"><i style="height: 65%"></i><small>T2</small></div>
                <div class="bar-column"><i style="height: 52%"></i><small>T3</small></div>
                <div class="bar-column active"><i style="height: 88%"></i><small>T4</small></div>
                <div class="bar-column"><i style="height: 59%"></i><small>T5</small></div>
              </div>
              <div class="chart-legend"><span><i></i> Thu nhập</span><span><i></i> Chi tiêu</span></div>
            </div>
            <div class="feature-copy"><span class="feature-number">02 / NHÌN RÕ</span><h3>Biểu đồ kể chuyện tiền bạc</h3><p>Theo dõi thu chi qua biểu đồ trực quan. Biết tiền đến từ đâu, đi về đâu và điều chỉnh đúng lúc.</p></div>
          </article>

          <article class="feature-card feature-goal">
            <div class="feature-visual goal-visual">
              <div class="goal-card">
                <div class="goal-card-heading"><span class="goal-emoji">✈️</span><span><strong>Du lịch Đà Lạt</strong><small>Mục tiêu của bạn</small></span><span class="goal-menu">•••</span></div>
                <div class="goal-progress-label"><span>Đã tiết kiệm</span><strong>6.800.000đ <small>/ 10.000.000đ</small></strong></div>
                <div class="progress-track"><span></span></div>
                <div class="goal-footer"><span>68% hoàn thành</span><span>Còn 3.200.000đ</span></div>
              </div>
              <div class="goal-stamp"><span>✦</span><strong>Đang<br>tiến tới!</strong></div>
            </div>
            <div class="feature-copy"><span class="feature-number">03 / CHINH PHỤC</span><h3>Mục tiêu gần hơn mỗi ngày</h3><p>Đặt mục tiêu tài chính cho điều bạn yêu thích và theo dõi tiến độ từng bước một.</p></div>
          </article>
        </div>
      </section>

      <section class="how-section" id="cach-hoat-dong">
        <div class="how-inner section-wrap">
          <div class="how-copy">
            <div class="eyebrow">BẮT ĐẦU THẬT DỄ</div>
            <h2>Thói quen nhỏ.<br><span>Thay đổi lớn.</span></h2>
            <p>Chỉ mất vài phút mỗi ngày để xây dựng một mối quan hệ lành mạnh hơn với tiền bạc.</p>
            <a class="text-link" href="#cai-dat">Tìm hiểu cách cài đặt <span aria-hidden="true">→</span></a>
          </div>
          <div class="steps">
            <article class="step"><span class="step-number">01</span><div><h3>Ghi lại khi phát sinh</h3><p>Vừa nhận lương hay thanh toán một món đồ? Thêm giao dịch ngay để sổ thu chi luôn chính xác.</p></div><span class="step-icon">✍️</span></article>
            <article class="step"><span class="step-number">02</span><div><h3>Xem lại bức tranh của bạn</h3><p>Biểu đồ giúp bạn nhận ra thói quen chi tiêu và tìm cơ hội tiết kiệm phù hợp.</p></div><span class="step-icon">📊</span></article>
            <article class="step"><span class="step-number">03</span><div><h3>Tiến gần mục tiêu hơn</h3><p>Mỗi khoản tiết kiệm là một bước nhỏ đưa bạn tới chuyến đi, món đồ hay ước mơ tiếp theo.</p></div><span class="step-icon">🌱</span></article>
          </div>
        </div>
      </section>

      <section class="download-section section-wrap" id="cai-dat">
        <div class="download-card">
          <div class="download-copy">
            <div class="eyebrow"><span class="eyebrow-dot"></span> SẴN SÀNG BẮT ĐẦU?</div>
            <h2>Một bước nhỏ hôm nay.<br><span>Một tương lai an tâm hơn.</span></h2>
            <p>Chọn cách cài đặt phù hợp với điện thoại Android của bạn.</p>
            <div class="download-options">
              <article class="download-option" id="apk-download">
                <span class="store-icon apk-icon">↓</span>
                <div><h3>Cài bằng file APK</h3><p>Tải file APK chính thức, mở tệp trên điện thoại và làm theo hướng dẫn cài đặt.</p><span class="coming-soon">Liên kết APK sẽ được cập nhật khi phát hành</span></div>
              </article>
              <article class="download-option">
                <span class="store-icon play-store-icon">▶</span>
                <div><h3>Google Play Store</h3><p>Tìm Do It Now trên Google Play, nhấn <strong>Cài đặt</strong> để tải ứng dụng an toàn.</p><span class="coming-soon">Ứng dụng sẽ có mặt trên Google Play khi phát hành</span></div>
              </article>
            </div>
            <p class="download-note"><span>ⓘ</span> Chỉ cài APK từ nguồn chính thức. Liên kết tải sẽ được bổ sung khi ứng dụng sẵn sàng.</p>
          </div>
          <div class="download-art" aria-hidden="true">
            <div class="download-sun"></div><div class="download-plant plant-left">✿</div><div class="download-plant plant-right">✦</div>
            <div class="download-phone"><span class="phone-speaker"></span><span class="phone-logo">✓</span><strong>Chào bạn!</strong><p>Bắt đầu hành trình<br>tài chính của riêng mình.</p><div class="phone-button"></div></div>
            <span class="download-sparkle sparkle-one">✳</span><span class="download-sparkle sparkle-two">✦</span>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <a class="brand" href="#" aria-label="Do It Now - Trang chủ">
        <span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M8 16.5 13.2 22 24 10" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
        <span>do it <strong>now</strong></span>
      </a>
      <p>Quản lý chi tiêu nhẹ nhàng, sống an tâm mỗi ngày.</p>
      <span class="copyright">© 2026 Do It Now</span>
    </footer>
  `
})
export class AppComponent {}
