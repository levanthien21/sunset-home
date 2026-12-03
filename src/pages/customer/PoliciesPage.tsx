import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, CalendarClock, FileText, HelpCircle, MessageSquareWarning } from 'lucide-react';

const POLICY_NAV = [
  { id: 'quy-dinh', label: 'Quy định & Nội quy' },
  { id: 'huong-dan', label: 'Hướng dẫn đặt phòng' },
  { id: 'thanh-toan', label: 'Chính sách thanh toán' },
  { id: 'hoan-huy', label: 'Đổi lịch & Hoàn hủy' },
  { id: 'bao-mat', label: 'Bảo mật thông tin' },
  { id: 'khieu-nai', label: 'Giải quyết khiếu nại' },
];

export default function PoliciesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-28 md:pt-32 pb-24 px-4 sm:px-6 max-w-4xl mx-auto font-sans text-gray-900"
    >
      <div className="text-center mb-10 md:mb-14">
        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B8860B] mb-3">
          Sunset Homestay
        </p>
        <h1 className="text-3xl md:text-4xl font-serif mb-4">Chính sách &amp; Điều khoản</h1>
        <p className="text-sm md:text-base text-gray-500 font-light max-w-2xl mx-auto">
          Các quy định lưu trú, hướng dẫn giao dịch, chính sách thanh toán và cam kết bảo mật thông tin khách hàng tại Sunset Homestay.
        </p>
      </div>

      {/* Quick Anchor Navigation */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {POLICY_NAV.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="px-3.5 py-2 rounded-full bg-white border border-stone-200 text-xs font-medium text-stone-700 hover:border-[#B8860B] hover:text-[#B8860B] transition-colors shadow-sm"
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="space-y-10 md:space-y-12">
        {/* 1. Quy định nhận, trả phòng & Nội quy Homestay */}
        <section id="quy-dinh" className="scroll-mt-28 bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-yellow-700 mb-6 border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <FileText className="w-5 h-5 shrink-0" />
            1. Quy định nhận, trả phòng &amp; Nội quy Homestay
          </h2>
          <div className="space-y-5 font-light text-gray-600 text-sm md:text-base leading-relaxed">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Thời gian nhận &amp; trả phòng</h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="font-semibold text-gray-900">Nhận phòng (Check-in):</strong> Trước giờ nhận phòng 5–10 phút, Sunset Homestay sẽ gửi hướng dẫn nhận phòng tự động và mật khẩu cửa qua email/Zalo đã đăng ký.
                </li>
                <li>
                  <strong className="font-semibold text-gray-900">Trả phòng (Check-out):</strong> Trả phòng trễ quá 5 phút phụ thu 50.000đ, trễ quá 10 phút phụ thu 100.000đ. Trường hợp có nhu cầu gia hạn thêm giờ (tối đa 2 giờ), quý khách vui lòng báo trước 30 phút để kiểm tra lịch trống.
                </li>
                <li>
                  <strong className="font-semibold text-gray-900">Số lượng khách tiêu chuẩn:</strong> Tối đa 2 khách/phòng (có thể thêm tối đa 1 khách với phụ thu 100.000đ; tổng cộng không quá 3 khách/phòng).
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Nội quy lưu trú</h3>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="font-semibold text-gray-900">Không hút thuốc:</strong> Tuyệt đối không hút thuốc lá (bao gồm thuốc lá điện tử) trong phòng và khu vực sinh hoạt chung. Quý khách vui lòng chỉ hút thuốc ngoài ban công.
                </li>
                <li>
                  <strong className="font-semibold text-gray-900">Giữ yên tĩnh:</strong> Vui lòng giảm âm lượng, không tụ tập tiệc tùng ồn ào sau 22:00 để đảm bảo không gian nghỉ ngơi cho khu vực xung quanh.
                </li>
                <li>
                  <strong className="font-semibold text-gray-900">Giữ gìn vệ sinh chung:</strong> Quý khách vui lòng dọn dẹp gọn gàng sau khi nấu nướng hoặc tổ chức tiệc. Nếu không, phí dọn dẹp phụ thu là 300.000đ.
                </li>
                <li>
                  <strong className="font-semibold text-gray-900">Vật nuôi &amp; Tài sản:</strong> Không mang theo thú cưng (trừ khi đã liên hệ và được xác nhận trước). Quý khách vui lòng bảo quản trang thiết bị trong phòng; mọi hư hại do lỗi sử dụng sẽ được bồi thường theo giá trị thực tế.
                </li>
                <li>
                  <strong className="font-semibold text-gray-900">Tuân thủ pháp luật:</strong> Nghiêm cấm tàng trữ, sử dụng chất cấm, vũ khí, chất dễ cháy nổ hoặc thực hiện các hành vi vi phạm pháp luật tại homestay.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 2. Hướng dẫn đặt phòng & Quy trình nhận phòng */}
        <section id="huong-dan" className="scroll-mt-28 bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-yellow-700 mb-6 border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 shrink-0" />
            2. Hướng dẫn đặt phòng &amp; Quy trình giao dịch
          </h2>
          <ol className="space-y-3 font-light text-gray-600 text-sm md:text-base leading-relaxed list-decimal pl-5">
            <li>
              <strong className="font-semibold text-gray-900">Bước 1 — Chọn chi nhánh:</strong> Quý khách chọn chi nhánh đang hoạt động trên website Sunset Homestay.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Bước 2 — Chọn ngày &amp; phòng:</strong> Chọn ngày nhận phòng, xem thông tin tiện ích, khung giờ đã kín và chọn phòng phù hợp.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Bước 3 — Chọn gói dịch vụ &amp; điền thông tin:</strong> Chọn gói thời gian (Combo giờ, Qua đêm, Theo ngày), giờ nhận phòng, số lượng khách và điền đầy đủ thông tin cá nhân (Họ tên, SĐT, Email, CCCD &amp; ngày cấp, Ngày sinh) để phục vụ xác nhận đơn và khai báo lưu trú.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Bước 4 — Xác nhận &amp; Thanh toán:</strong> Kiểm tra lại chi tiết đơn đặt phòng, tích chọn đồng ý với Chính sách &amp; Điều khoản, sau đó tiến hành quét mã QR thanh toán qua cổng PayOS.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Bước 5 — Nhận xác nhận &amp; Check-in tự động:</strong> Ngay khi thanh toán thành công, hệ thống tự động gửi Email xác nhận mã đặt phòng. Trước giờ nhận phòng 5–10 phút, homestay sẽ gửi hướng dẫn check-in và mật khẩu vào phòng.
            </li>
          </ol>
        </section>

        {/* 3. Chính sách thanh toán */}
        <section id="thanh-toan" className="scroll-mt-28 bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-yellow-700 mb-6 border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 shrink-0" />
            3. Chính sách thanh toán &amp; Bảo mật giao dịch
          </h2>
          <ul className="space-y-3 font-light text-gray-600 text-sm md:text-base leading-relaxed list-disc pl-5">
            <li>
              <strong className="font-semibold text-gray-900">Hình thức thanh toán:</strong> Quý khách thanh toán 100% giá trị đơn đặt phòng trực tuyến bằng hình thức chuyển khoản quét mã VietQR thông qua cổng thanh toán trung gian <strong className="font-semibold text-gray-900">PayOS</strong>.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Thời gian giữ phòng khi chờ thanh toán:</strong> Hệ thống tạm giữ phòng trong vòng <strong className="font-semibold text-gray-900">03 phút</strong> kể từ khi tạo mã QR. Nếu quá thời hạn trên mà giao dịch chưa hoàn tất, đơn sẽ tự động hủy để giải phóng phòng cho khách hàng khác.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Xác nhận giao dịch:</strong> Sau khi chuyển khoản đúng số tiền và nội dung trên mã QR, hệ thống sẽ tự động cập nhật trạng thái &ldquo;Đã thanh toán&rdquo; và gửi hóa đơn/xác nhận về email của quý khách.
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Cam kết bảo mật thanh toán:</strong> Toàn bộ giao dịch thanh toán được xử lý trực tiếp trên hạ tầng bảo mật của cổng thanh toán PayOS và ngân hàng phát hành. Website Sunset Homestay không lưu trữ thông tin thẻ ngân hàng, mật khẩu hay mã OTP của khách hàng.
            </li>
          </ul>
        </section>

        {/* 4. Chính sách đổi lịch & Hoàn hủy phòng */}
        <section id="hoan-huy" className="scroll-mt-28 bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-yellow-700 mb-6 border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <CalendarClock className="w-5 h-5 shrink-0" />
            4. Chính sách đổi lịch &amp; Hoàn hủy phòng
          </h2>
          <ul className="space-y-3 font-light text-gray-600 text-sm md:text-base leading-relaxed list-disc pl-5">
            <li>
              <strong className="font-semibold text-gray-900">Hỗ trợ dời lịch:</strong> Hỗ trợ dời lịch miễn phí <strong className="font-semibold text-gray-900">01 lần</strong> nếu quý khách thông báo trước giờ nhận phòng ít nhất <strong className="font-semibold text-gray-900">48 giờ</strong> (tùy thuộc vào tình trạng phòng trống ở khung giờ mới).
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Hủy phòng từ phía khách hàng:</strong> Các đơn đặt phòng đã thanh toán thành công sẽ không áp dụng hoàn tiền khi quý khách tự ý hủy phòng hoặc không đến nhận phòng (No-show).
            </li>
            <li>
              <strong className="font-semibold text-gray-900">Trường hợp lỗi từ phía Homestay:</strong> Nếu có sự cố kỹ thuật khách quan khiến phòng đã đặt không thể phục vụ, Sunset Homestay cam kết hỗ trợ nâng hạng/đổi sang phòng tương đương hoặc hoàn lại 100% số tiền quý khách đã thanh toán trong vòng 24–48 giờ làm việc.
            </li>
          </ul>
        </section>

        {/* 5. Chính sách bảo mật thông tin cá nhân (Theo Điều 69 Nghị định 52/2013/NĐ-CP) */}
        <section id="bao-mat" className="scroll-mt-28 bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-yellow-700 mb-6 border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            5. Chính sách bảo mật thông tin cá nhân
          </h2>
          <div className="space-y-4 font-light text-gray-600 text-sm md:text-base leading-relaxed">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.1. Mục đích và phạm vi thu thập thông tin</h3>
              <p>
                Khi quý khách đăng ký tài khoản hoặc đặt phòng tại Sunset Homestay, chúng tôi thu thập các thông tin cá nhân cần thiết gồm: Họ và tên, Số điện thoại, Địa chỉ email, Số CCCD/CMND, Ngày cấp CCCD và Ngày tháng năm sinh. Thông tin này được sử dụng nhằm xác nhận đơn đặt phòng, gửi mã nhận phòng, hỗ trợ khách hàng và thực hiện nghĩa vụ khai báo tạm trú theo quy định pháp luật Việt Nam về kinh doanh dịch vụ lưu trú.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.2. Phạm vi sử dụng thông tin</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Xác nhận đặt phòng, gửi thông tin hướng dẫn check-in và hỗ trợ trong suốt quá trình lưu trú.</li>
                <li>Thực hiện khai báo lưu trú với cơ quan công an địa phương theo đúng quy định hiện hành.</li>
                <li>Liên hệ giải quyết các yêu cầu hỗ trợ, đổi lịch hoặc khiếu nại phát sinh.</li>
                <li>Ngăn ngừa các hành vi gian lận, phá hủy tài khoản hoặc giả mạo thông tin khách hàng.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.3. Thời gian lưu trữ thông tin</h3>
              <p>
                Dữ liệu cá nhân của khách hàng sẽ được lưu trữ trên hệ thống bảo mật của Sunset Homestay trong suốt thời gian cung cấp dịch vụ và theo thời hạn lưu trữ hồ sơ lưu trú/kế toán do pháp luật quy định, hoặc cho đến khi khách hàng có yêu cầu hủy bỏ dữ liệu (trừ trường hợp pháp luật yêu cầu tiếp tục lưu trữ).
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.4. Những người hoặc tổ chức có thể được tiếp cận thông tin</h3>
              <p>
                Sunset Homestay cam kết không bán, trao đổi hay chia sẻ thông tin cá nhân của khách hàng cho bên thứ ba vì mục đích thương mại. Các đối tượng được phép tiếp cận thông tin bao gồm:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-1">
                <li>Bộ phận quản trị và lễ tân của Sunset Homestay phục vụ trực tiếp cho việc xác nhận và chăm sóc đơn đặt phòng.</li>
                <li>Cơ quan nhà nước có thẩm quyền khi thực hiện khai báo lưu trú hoặc khi có yêu cầu bằng văn bản theo quy định pháp luật.</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.5. Đơn vị thu thập và quản lý thông tin cá nhân</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong className="font-semibold text-gray-900">Đơn vị quản lý:</strong> Sunset Homestay</li>
                <li><strong className="font-semibold text-gray-900">Hotline:</strong> <a href="tel:0364135809" className="text-[#B8860B] hover:underline font-medium">0364.135.809</a></li>
                <li><strong className="font-semibold text-gray-900">Email:</strong> <a href="mailto:sunsethomestay2026@gmail.com" className="text-[#B8860B] hover:underline font-medium">sunsethomestay2026@gmail.com</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.6. Phương tiện và công cụ để khách hàng tiếp cận, chỉnh sửa dữ liệu cá nhân</h3>
              <p>
                Quý khách có quyền tự kiểm tra lịch sử đặt phòng tại mục <strong className="font-semibold text-gray-900">Tài khoản cá nhân (/profile)</strong> trên website, hoặc liên hệ trực tiếp qua Hotline <strong className="font-semibold text-gray-900">0364.135.809</strong> / Email <strong className="font-semibold text-gray-900">sunsethomestay2026@gmail.com</strong> để yêu cầu cập nhật, điều chỉnh hoặc xóa thông tin cá nhân của mình.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-1">5.7. Cam kết bảo mật</h3>
              <p>
                Thông tin cá nhân của khách hàng trên website được cam kết bảo mật tuyệt đối theo chính sách này. Trong trường hợp máy chủ lưu trữ thông tin bị tấn công dẫn đến mất mát dữ liệu cá nhân, Sunset Homestay có trách nhiệm thông báo vụ việc cho cơ quan chức năng điều tra xử lý kịp thời và thông báo cho khách hàng được biết.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Quy trình tiếp nhận & Giải quyết khiếu nại */}
        <section id="khieu-nai" className="scroll-mt-28 bg-white rounded-2xl p-6 md:p-8 border border-stone-200/80 shadow-sm">
          <h2 className="text-lg md:text-xl font-bold uppercase tracking-wider text-yellow-700 mb-6 border-b border-gray-100 pb-3 flex items-center gap-2.5">
            <MessageSquareWarning className="w-5 h-5 shrink-0" />
            6. Cơ chế tiếp nhận &amp; Giải quyết khiếu nại
          </h2>
          <div className="space-y-3 font-light text-gray-600 text-sm md:text-base leading-relaxed">
            <p>
              Mọi thắc mắc, phản ánh về chất lượng dịch vụ, giao dịch thanh toán hoặc nghi ngờ thông tin cá nhân bị sử dụng sai mục đích, quý khách vui lòng liên hệ trực tiếp qua:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong className="font-semibold text-gray-900">Hotline / Zalo hỗ trợ:</strong> <a href="tel:0364135809" className="text-[#B8860B] hover:underline font-medium">0364.135.809</a></li>
              <li><strong className="font-semibold text-gray-900">Email tiếp nhận khiếu nại:</strong> <a href="mailto:sunsethomestay2026@gmail.com" className="text-[#B8860B] hover:underline font-medium">sunsethomestay2026@gmail.com</a></li>
            </ul>
            <p>
              <strong className="font-semibold text-gray-900">Thời hạn xử lý:</strong> Sunset Homestay cam kết phản hồi tiếp nhận trong vòng <strong className="font-semibold text-gray-900">24 giờ</strong> và phối hợp giải quyết dứt điểm mọi khiếu nại trong tối đa <strong className="font-semibold text-gray-900">03–05 ngày làm việc</strong> trên tinh thần thiện chí, minh bạch và tuân thủ pháp luật Việt Nam.
            </p>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
