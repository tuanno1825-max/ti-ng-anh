// Bổ sung bản dịch đầy đủ (viFull) & giải thích chi tiết (explain / explanations) cho Unit 4, 5, 6 trong data.js
// Đồng thời sắp xếp lại các mảng dữ liệu theo thứ tự Unit 1 -> Unit 8.

(function () {
  const mcViFullMap = {
    // Unit 4
    'u4-mc-1': 'Ô (cell) là thuật ngữ mô tả một ô hình chữ nhật đơn lẻ trong bảng tính.',
    'u4-mc-2': 'Chức năng chính của khóa chính (primary key) trong cơ sở dữ liệu là định danh duy nhất các bản ghi (To uniquely identify records).',
    'u4-mc-3': 'Bút cảm ứng (Stylus) là thiết bị được dùng để nhập trực tiếp bản vẽ vào máy tính.',
    'u4-mc-4': 'Cột (column) là một tập hợp các ô xếp theo chiều dọc trong bảng tính.',
    'u4-mc-5': 'Formulae là dạng số nhiều được dùng cho tập hợp nhiều công thức trong bảng tính.',
    'u4-mc-6': 'Hàng (row) mô tả một nhóm các ô nằm theo chiều ngang trong bảng.',
    'u4-mc-7': 'Khóa chính (primary key) là yếu tố thiết yếu để đảm bảo các mục nhập là duy nhất trong cơ sở dữ liệu.',
    'u4-mc-8': 'Truy vấn cơ sở dữ liệu (query the database) là hành động cho phép yêu cầu/trích xuất dữ liệu từ cơ sở dữ liệu.',
    'u4-mc-9': 'Thiết bị NAS (NAS device) cung cấp bộ nhớ lưu trữ tập trung có thể truy cập qua mạng.',
    'u4-mc-10': 'Một hàm (function) trong bảng tính là phép tính dựa trên các giá trị đầu vào (a calculation based on inputs).',
    'u4-mc-11': 'Cài đặt quyền truy cập (setting permissions) là thuật ngữ chỉ hành động giới hạn hoặc cấp quyền truy cập vào tài nguyên.',
    'u4-mc-12': 'Mục đích của việc triển khai phần mềm (deploying software) là đưa hệ thống hoặc ứng dụng vào trạng thái sẵn sàng sử dụng (To enable a system or application to be used).',
    'u4-mc-13': 'Bản ghi (record) mô tả một mục dữ liệu đơn lẻ (một hàng) trong bảng cơ sở dữ liệu.',
    'u4-mc-14': 'Công thức (formula) chỉ một tập hợp quy tắc được áp dụng để tính toán hoặc xử lý dữ liệu.',
    'u4-mc-15': 'Để lấy lại dữ liệu cụ thể từ cơ sở dữ liệu, bạn cần truy vấn cơ sở dữ liệu (query the database).',
    'u4-mc-16': 'Mục đích chính của bảng tính (spreadsheet) là lưu trữ dữ liệu theo định dạng có cấu trúc (To store data in a structured format).',
    'u4-mc-17': 'Trang tính (worksheet) là thuật ngữ mô tả một tập hợp gồm các hàng và cột trong bảng tính.',
    'u4-mc-18': 'Bút cảm ứng (Stylus) thường được dùng để tương tác với bảng vẽ đồ họa (graphics tablet).',
    'u4-mc-19': 'Cài đặt quyền truy cập (setting permissions) là điều cần thiết để bảo vệ dữ liệu nhạy cảm trong một hệ thống.',
    'u4-mc-20': 'Hệ quản trị cơ sở dữ liệu (Database Management System - DBMS) là hệ thống dùng để quản lý dữ liệu theo định dạng quan hệ.',
    'u4-mc-21': 'Công dụng phổ biến của thiết bị NAS trong văn phòng là lưu trữ và chia sẻ các tệp dung lượng lớn qua mạng (Storing and sharing large files across the network).',
    'u4-mc-22': 'Bạn thực hiện hành động lấy lại bản ghi (Retrieve a record) để truy cập một bản ghi cụ thể từ cơ sở dữ liệu.',
    'u4-mc-23': 'Hàm (function) là công cụ được dùng để thực hiện các phép tính phức tạp một cách tự động trong bảng tính.',
    'u4-mc-24': 'Microsoft Access là công cụ phần mềm bạn dùng để tạo và quản lý cơ sở dữ liệu quan hệ.',
    'u4-mc-25': 'Vai trò của quản trị (administration) trong hệ thống cơ sở dữ liệu là quản lý quyền truy cập của người dùng và cấu trúc cơ sở dữ liệu (Managing user access and database structure).',

    // Unit 5
    'u5-mc-1': 'Công ty chúng tôi đang tìm kiếm một dịch vụ lưu trữ web (web hosting) đáng tin cậy để lưu trữ trang web của mình.',
    'u5-mc-2': 'Trước khi đưa ra quyết định, điều quan trọng là phải so sánh (compare) giá của các nhà cung cấp dịch vụ khác nhau.',
    'u5-mc-3': 'Cô ấy quyết định mua (purchase) một chiếc máy tính xách tay mới cho công việc của mình.',
    'u5-mc-4': 'Dịch vụ lưu trữ riêng (Dedicated hosting) cung cấp tài nguyên lưu trữ riêng biệt dành độc quyền cho một người dùng hoặc tổ chức.',
    'u5-mc-5': 'Công ty đưa ra cam kết hoàn tiền (money-back guarantee) nếu dịch vụ không đáp ứng được kỳ vọng.',
    'u5-mc-6': 'Thời gian hoạt động liên tục (Uptime) là thước đo khoảng thời gian một hệ thống hoạt động và sẵn sàng phục vụ.',
    'u5-mc-7': 'Băng thông (bandwidth) cao hơn cho phép truyền dữ liệu nhanh hơn và hiệu suất tốt hơn.',
    'u5-mc-8': 'Mỗi thiết bị kết nối Internet đều có một địa chỉ IP (IP address) duy nhất.',
    'u5-mc-9': 'Bạn cần có giấy phép bản quyền (license) để sử dụng phần mềm này một cách hợp pháp.',
    'u5-mc-10': 'Sản phẩm này đáp ứng tiêu chuẩn (standard) của ngành về an toàn và chất lượng.',
    'u5-mc-11': 'Dung lượng tối đa (maximum) của thiết bị này là 1 TB.',
    'u5-mc-12': 'Có một khoản phí cài đặt (set-up fee) cho việc cài đặt phần mềm mới lên hệ thống của bạn.',
    'u5-mc-13': 'Phí hàng tháng (monthly fee) cho dịch vụ thuê bao này là 10 đô la.',
    'u5-mc-14': 'Giá của sản phẩm này khá hợp lý (reasonable) so với các tính năng của nó.',
    'u5-mc-15': 'Chiếc điện thoại này đi kèm với nhiều phụ kiện (accessories), bao gồm ốp lưng và tai nghe.',
    'u5-mc-16': 'Chúng tôi cần dây cáp nối dài (extended cable) để kết nối các thiết bị đặt cách xa nhau.',
    'u5-mc-17': 'Luôn rất hữu ích khi có một pin dự phòng (spare battery) phòng trường hợp pin ban đầu bị hỏng.',
    'u5-mc-18': 'Hãy đảm bảo mang theo bộ sạc (charger) điện thoại khi bạn đi du lịch.',
    'u5-mc-19': 'Vui lòng gửi cho chúng tôi một bảng báo giá (quotation) cho dự án trước cuối tuần này.',
    'u5-mc-20': 'Tổng chi phí sở hữu (total cost of ownership) bao gồm toàn bộ các khoản chi phí trong suốt vòng đời của tài sản.',
    'u5-mc-21': 'Chi phí ban đầu (initial cost) của thiết bị này khá cao, nhưng nó sẽ tiết kiệm tiền về lâu dài.',
    'u5-mc-22': 'Trong mô hình định giá phân tầng (Tiered pricing), có ít nhất hai cấp độ mà mỗi cấp độ có mức giá khác nhau và có thể có bộ tính năng khác nhau.',
    'u5-mc-23': 'Trong mô hình định giá thuê bao (Subscription pricing), người mua trả một khoản phí định kỳ, thường là hàng tháng, để sử dụng phần mềm.',
    'u5-mc-24': 'Định giá truyền thống (Traditional pricing) có các bản cập nhật lớn tính phí và các bản cập nhật nhỏ miễn phí.',
    'u5-mc-25': 'Trong phần mềm miễn phí (freeware), quảng cáo có thể chiếm một phần không gian trên màn hình.',

    // Unit 6
    'u6-mc-1': 'Chức năng chính của nhắn tin tức thời trong mạng xã hội doanh nghiệp là giao tiếp văn bản theo thời gian thực (Real-time text communication).',
    'u6-mc-2': 'Diễn đàn (Forums) là công cụ được sử dụng cho các cuộc thảo luận trong môi trường doanh nghiệp.',
    'u6-mc-3': 'Tính năng chuyển giọng nói thành văn bản (Speech-to-text) chuyển đổi ngôn ngữ nói thành văn bản.',
    'u6-mc-4': 'Mục đích của công nghệ chuyển văn bản thành giọng nói (text-to-speech) là chuyển đổi văn bản thành âm thanh (Convert text to audio).',
    'u6-mc-5': 'Phòng họp chuyên dụng (Dedicated conference room) được thiết kế riêng cho các cuộc họp doanh nghiệp.',
    'u6-mc-6': 'Điện thoại video (Videophones) là thiết bị được dùng cho các cuộc gọi video trong môi trường doanh nghiệp.',
    'u6-mc-7': 'Hội nghị truyền hình (Video conferencing) là công cụ hỗ trợ tổ chức các cuộc họp kinh doanh từ xa.',
    'u6-mc-8': 'Chức năng của nén dữ liệu (data compression) là giảm dung lượng tệp tin (Reduce file size).',
    'u6-mc-9': 'Thương mại điện tử (E-commerce) là nền tảng được dùng để mua và bán sản phẩm trực tuyến.',
    'u6-mc-10': 'Giao diện người dùng (User interface) chỉ thiết kế và bố cục mà người dùng tương tác trực tiếp.',
    'u6-mc-11': 'Trong ngữ cảnh phần mềm doanh nghiệp, tích hợp (integrate) có nghĩa là kết hợp các hệ thống lại với nhau (Combine systems).',
    'u6-mc-12': 'Từ viết tắt ghép chữ cái đầu (Acronym) là dạng viết gọn của một cụm từ hoặc chuỗi từ.',
    'u6-mc-13': 'Chức năng của giỏ hàng (shopping basket) trong thương mại điện tử là lưu các mặt hàng dự định mua (Store items to purchase).',
    'u6-mc-14': 'Ví điện tử (E-wallet) chỉ phương thức kỹ thuật số lưu trữ thông tin thanh toán.',
    'u6-mc-15': 'NFC là viết tắt của cụm từ Near Field Communication (giao tiếp tầm ngắn / trường gần).',
    'u6-mc-16': 'Tính linh hoạt (Flexibility) chỉ khả năng thích ứng với các tình huống khác nhau.',
    'u6-mc-17': 'Bảng điều khiển (Control panels) được dùng để điều khiển và quản lý phần cứng hoặc phần mềm.',
    'u6-mc-18': 'Màn hình độ nét cao (High-definition monitors) mang lại chất lượng hình ảnh vượt trội.',
    'u6-mc-19': 'Người tham gia tại chỗ (local participants) là những người dùng ở cùng một địa điểm vật lý (Users in the same physical location).',
    'u6-mc-20': 'Người tham gia từ xa (remote participants) là những người dùng tham gia từ các địa điểm khác nhau (Users from different locations).',
    'u6-mc-21': 'Vai trò của bộ điều khiển đa điểm (MCU) trong hội nghị truyền hình là quản lý và điều khiển cuộc họp (Manage and control the meeting).',
    'u6-mc-22': 'Địa chỉ giao hàng (delivery address) được sử dụng trong thương mại điện tử (E-commerce).',
    'u6-mc-23': 'Bộ phận Kế toán (Accounting) chịu trách nhiệm quản lý hồ sơ tài chính.',
    'u6-mc-24': 'Thành phần (Components) chỉ các bộ phận cấu thành nên một hệ thống.',
    'u6-mc-25': 'B2B là viết tắt của cụm từ Business-to-Business (giao dịch giữa doanh nghiệp với doanh nghiệp).'
  };

  MC_DATA.forEach((item) => {
    if (mcViFullMap[item.id] && !item.viFull) {
      item.viFull = mcViFullMap[item.id];
    }
  });

  const matchingExplains = {
    'm4-1': 'System Administration (quản trị hệ thống) là công tác quản lý và bảo trì hệ thống máy tính ("Management and maintenance of computer systems").',
    'm4-2': 'Database (cơ sở dữ liệu) là tập hợp dữ liệu được tổ chức khoa học để truy xuất nhanh chóng.',
    'm4-3': 'Spreadsheet (bảng tính) tổ chức dữ liệu theo định dạng hàng (rows) và cột (columns).',
    'm4-4': 'Primary Key (khóa chính) là cột/trường định danh duy nhất cho mỗi bản ghi trong bảng CSDL.',
    'm4-5': 'Touchpad (bàn di chuột) là bề mặt cảm ứng trên laptop giúp di chuyển con trỏ chuột.',
    'm4-6': 'Multifunction Printer tích hợp nhiều chức năng in, quét, sao chép và gửi fax trên cùng thiết bị.',
    'm4-7': 'Stylus là bút cảm ứng dạng cây bút để viết, vẽ hoặc nhập liệu trên màn hình cảm ứng/bảng vẽ.',
    'm4-8': 'NAS (Network Attached Storage) là ổ lưu trữ gắn vào mạng nội bộ để nhiều người dùng chia sẻ tệp tin.',
    'm4-9': 'Record (bản ghi) tương ứng với một hàng dữ liệu đơn lẻ trong bảng cơ sở dữ liệu.',
    'm4-10': 'Retrieve nghĩa là truy xuất hoặc lấy lại dữ liệu từ cơ sở dữ liệu hay bộ nhớ.',

    'm5-1': 'Web hosting là dịch vụ lưu trữ mã nguồn và dữ liệu giúp trang web truy cập được trên Internet.',
    'm5-2': 'Purchase đồng nghĩa với "to buy" — mua một sản phẩm hoặc dịch vụ.',
    'm5-3': 'License là giấy phép cấp quyền sử dụng hợp pháp phần mềm hoặc dịch vụ.',
    'm5-4': 'Bandwidth (băng thông) đo lượng dữ liệu truyền tải tối đa qua mạng trong một khoảng thời gian.',
    'm5-5': 'Set-up fee là khoản chi phí ban đầu bạn trả để cài đặt phần mềm mới lên hệ thống.',
    'm5-6': 'Quotation là bảng báo giá chi tiết chi phí của sản phẩm/dịch vụ trước khi mua.',
    'm5-7': 'CAD (Computer-Aided Design) là hệ thống hỗ trợ thiết kế kỹ thuật bằng máy tính.',
    'm5-8': 'Compatibility (khả năng tương thích) là việc hai phần mềm hoặc thiết bị hoạt động trơn tru cùng nhau.',
    'm5-9': 'TCO (Total Cost of Ownership) là tổng chi phí sở hữu, bao gồm cả tiền mua ban đầu lẫn chi phí vận hành/bảo trì.',
    'm5-10': 'Maintenance cost là chi phí sửa chữa, bảo dưỡng để duy trì hệ thống hoạt động tốt.',

    'm6-1': 'E-commerce (thương mại điện tử) chỉ hoạt động mua và bán hàng hóa, dịch vụ qua mạng trực tuyến.',
    'm6-2': 'User interface (giao diện người dùng) là phần hình ảnh, nút bấm trực quan giúp người dùng tương tác với phần mềm.',
    'm6-3': 'E-wallet / Digital wallet là ví điện tử lưu thông tin thanh toán giúp giao dịch trực tuyến nhanh và an toàn.',
    'm6-4': 'NFC (Near Field Communication) là công nghệ kết nối không dây cự ly rất gần giữa hai thiết bị.',
    'm6-5': 'Enterprise social media là nền tảng mạng xã hội nội bộ giúp nhân viên doanh nghiệp giao tiếp và cộng tác.',
    'm6-6': 'Instant messaging (nhắn tin tức thời) cho phép trao đổi văn bản thời gian thực qua Internet.',
    'm6-7': 'Dedicated room là phòng chuyên dụng được thiết kế riêng cho một mục đích, ví dụ phòng họp hội nghị truyền hình.',
    'm6-8': 'Control panels là bảng điều khiển giúp người dùng theo dõi và điều chỉnh thông số thiết bị/hệ thống.',
    'm6-9': 'High-definition monitors là màn hình độ phân giải cao cho chất lượng hình ảnh sắc nét.',
    'm6-10': 'EDI (Electronic Data Interchange) là định dạng chuẩn để trao đổi dữ liệu kinh doanh điện tử giữa các hệ thống.'
  };

  [4, 5, 6].forEach((u) => {
    if (MATCHING_DATA[u]) {
      MATCHING_DATA[u].pairs.forEach((p) => {
        if (!p.explain && matchingExplains[p.id]) {
          p.explain = matchingExplains[p.id];
        }
      });
    }
  });

  const clozeExplanationsMap = {
    'cloze-u4-main': {
      1: {
        viFull: 'Bài viết này giới thiệu các khái niệm chính về cơ sở dữ liệu (database), đặc biệt trong điện toán đám mây.',
        explain: 'Trước danh từ "concepts" cần một danh từ bổ nghĩa chỉ chủ đề xuyên suốt bài ("khái niệm về cơ sở dữ liệu") -> "database".'
      },
      2: {
        viFull: '...một bảng cơ sở dữ liệu bao gồm một cột được gọi là khóa chính (primary key), giúp định danh duy nhất từng hàng.',
        explain: 'Cụm "uniquely identifies each row" (định danh duy nhất mỗi hàng) chính là định nghĩa của khóa chính ("primary key").'
      },
      3: {
        viFull: 'Ví dụ, trong một bảng hồ sơ / bản ghi nhân viên (employee records), cột employee_ID có thể làm khóa chính...',
        explain: 'Sau "employee" cần danh từ số nhiều chỉ các bản ghi nhân sự -> "records" (bản ghi).'
      },
      4: {
        viFull: '...cho phép cơ sở dữ liệu quản lý và truy xuất (retrieve) hiệu quả từng bản ghi.',
        explain: 'Đi song song với động từ nguyên thể "manage" sau "to" là "retrieve" (truy xuất/lấy lại từng bản ghi).'
      },
      5: {
        viFull: 'Các bản ghi sau đó có thể được trả về theo bất kỳ thứ tự (order) nào hoặc được lọc theo nhu cầu qua truy vấn.',
        explain: 'Cụm "in any order" nghĩa là theo bất kỳ thứ tự sắp xếp nào (tăng dần, giảm dần...).'
      },
      6: {
        viFull: '...mỗi tài liệu có một mã định danh duy nhất (unique identifier - key) và chứa siêu dữ liệu...',
        explain: 'Trước danh từ "identifier" cần tính từ chỉ tính không trùng lặp của khóa -> "unique" (duy nhất).'
      },
      7: {
        viFull: '...và chứa siêu dữ liệu (metadata) giúp cung cấp cấu trúc (structure).',
        explain: 'Sau động từ "provides" cần danh từ làm tân ngữ: metadata cung cấp cấu trúc cho dữ liệu -> "structure".'
      },
      8: {
        viFull: 'Không giống kho khóa-giá trị thông thường, kho lưu trữ tài liệu (document stores) cho phép cấu trúc dữ liệu phức tạp...',
        explain: 'Câu mở đầu đoạn 2 nhắc tới "document stores" -> chỗ trống trước "stores" là "document".'
      },
      9: {
        viFull: 'Khả năng (ability) lồng ghép tài liệu bên trong tài liệu khác giúp tăng tính linh hoạt.',
        explain: 'Cấu trúc "The ability to + V" (khả năng làm gì) đứng làm chủ ngữ cho động từ "adds".'
      },
      10: {
        viFull: 'Nhìn chung, bài viết cung cấp kiến thức nền tảng về các chức năng (functions) của cơ sở dữ liệu và ứng dụng của chúng.',
        explain: 'Sau "database" (và đi song song với "applications") là danh từ số nhiều "functions" (các chức năng của CSDL).'
      }
    },
    'cloze-u5-main': {
      1: {
        viFull: 'Những chi phí này bao gồm việc mua sắm (buying) và bảo trì máy tính, phần mềm và dịch vụ đám mây...',
        explain: 'Đi song song dạng V-ing với "and taking care of" là "buying" (mua sắm thiết bị/phần mềm).'
      },
      2: {
        viFull: 'Đầu tư vào CNTT rất quan trọng vì nó giúp doanh nghiệp làm việc tốt hơn (better), làm khách hàng hài lòng...',
        explain: 'Trạng từ so sánh hơn bổ nghĩa cho động từ "work" -> "work better" (làm việc hiệu quả/tốt hơn).'
      },
      3: {
        viFull: 'Một trong những chi phí CNTT chính là mua và bảo trì phần cứng (hardware) (như máy tính và máy chủ) và phần mềm...',
        explain: 'Phía sau mở ngoặc ví dụ "(like computers and servers)" và đi cặp với "and software" -> chọn "hardware" (phần cứng).'
      },
      4: {
        viFull: '...và phần mềm (như các chương trình (programs) và ứng dụng).',
        explain: 'Trong ngoặc giải thích cho "software", đứng song hành với "and apps" -> "programs" (các chương trình).'
      },
      5: {
        viFull: 'Điện toán đám mây đã thay đổi điều này bằng cách cho doanh nghiệp trả phí hàng tháng (monthly) thay vì mua đứt ban đầu...',
        explain: 'Trạng từ chỉ chu kỳ thanh toán đối lập với "buying everything upfront" -> "pay monthly" (trả hàng tháng).'
      },
      6: {
        viFull: 'Giữ cho dữ liệu và hệ thống an toàn khỏi tin tặc (hackers) là một khoản chi phí lớn khác.',
        explain: 'Câu sau nhắc tới "If a business gets hacked", nên sau "safe from" phải là tin tặc ("hackers").'
      },
      7: {
        viFull: 'Điều này bao gồm mua phần mềm bảo mật, thiết lập các lớp bảo vệ như tường lửa (firewalls)...',
        explain: 'Ví dụ cụ thể cho công cụ bảo vệ mạng ("protections") là tường lửa ("firewalls").'
      },
      8: {
        viFull: 'Trả lương cho nhân viên CNTT cũng là một phần lớn trong chi phí CNTT (IT costs).',
        explain: 'Chủ đề bài viết là chi phí CNTT ("IT costs") -> sau "IT" là danh từ số nhiều "costs".'
      },
      9: {
        viFull: 'Để quản lý chi phí CNTT, doanh nghiệp nên cố gắng sử dụng các nguồn lực / tài nguyên (resources) một cách khôn ngoan...',
        explain: 'Sau động từ "use" và trước trạng từ "wisely" cần danh từ chỉ nguồn lực tài nguyên CNTT -> "resources".'
      },
      10: {
        viFull: 'Quản lý tốt chi phí CNTT (IT costs) giúp doanh nghiệp giữ vững khả năng cạnh tranh và sự linh hoạt...',
        explain: 'Cụm từ khóa xuyên suốt cả bài -> "IT costs".'
      }
    },
    'cloze-u4-bonus': {
      1: {
        viFull: 'Cơ sở dữ liệu là một hệ thống lưu trữ hồ sơ kỹ thuật số (digital) giúp chúng ta lưu trữ, sắp xếp và quản lý thông tin.',
        explain: 'Trước cụm danh từ "filing system" cần tính từ phân biệt với sổ giấy thủ công -> "digital" (kỹ thuật số).'
      },
      2: {
        viFull: 'Cơ sở dữ liệu làm điều tương tự, nhưng nó thực hiện trên một chiếc máy tính (computer)...',
        explain: 'Sau mạo từ "on a" cần danh từ số ít chỉ thiết bị điện tử đối lập với cuốn sổ tay ("notebook") -> "computer".'
      },
      3: {
        viFull: 'Trong cơ sở dữ liệu, thông tin được lưu trữ trong các bảng (tables).',
        explain: 'Câu ngay sau giải thích "Think of a table like a spreadsheet..." nên thông tin được lưu trong các bảng ("tables").'
      },
      4: {
        viFull: 'Hãy hình dung một bảng giống như bảng tính với các hàng và cột (columns).',
        explain: 'Cặp từ cố định trong bảng tính/CSDL là "rows and columns" (hàng và cột).'
      },
      5: {
        viFull: 'Trường học sử dụng chúng để lưu trữ hồ sơ học sinh (student records), điểm số và thời khóa biểu.',
        explain: 'Ngữ cảnh trường học ("Schools") liệt kê cùng "grades, and schedules" -> chọn "student records" (hồ sơ học sinh).'
      },
      6: {
        viFull: 'Một trong những loại (types) cơ sở dữ liệu phổ biến nhất được gọi là "cơ sở dữ liệu quan hệ".',
        explain: 'Câu sau nhắc lại cụm "In this type..." nên sau "most popular" là danh từ số nhiều "types".'
      },
      7: {
        viFull: 'Ở loại này, các bảng có thể được kết nối (connected) với nhau thông qua thông tin dùng chung.',
        explain: 'Cụm bị động "can be connected to each other" tương ứng với câu ví dụ sau dùng từ đồng nghĩa "linked to".'
      },
      8: {
        viFull: 'Sử dụng cơ sở dữ liệu giúp dễ dàng tìm kiếm (search) thông tin cụ thể, cập nhật dữ liệu và tạo báo cáo.',
        explain: 'Cụm động từ "search for + thông tin" (tìm kiếm thông tin cụ thể).'
      },
      9: {
        viFull: 'Nó cũng giúp giữ dữ liệu an toàn và ngăn nắp, để bạn không bị mất thông tin (information) quan trọng.',
        explain: 'Sau tính từ "important" cần danh từ chỉ dữ liệu/thông tin -> "information".'
      },
      10: {
        viFull: 'Tóm lại, cơ sở dữ liệu là công cụ mạnh mẽ giúp chúng ta quản lý (manage) lượng lớn thông tin nhanh chóng và hiệu quả.',
        explain: 'Cấu trúc "helps us + V" (giúp chúng ta quản lý thông tin) -> động từ "manage".'
      }
    },
    'cloze-u6-bonus': {
      1: {
        viFull: '...tích hợp tất cả các thành phần (components): giao diện người dùng, giỏ hàng và hệ thống thanh toán.',
        explain: 'Phía sau dấu hai chấm liệt kê 3 thành phần của hệ thống TMĐT -> cần danh từ số nhiều "components".'
      },
      2: {
        viFull: '...điều quan trọng là khách hàng (customers) thích sử dụng nó.',
        explain: 'Đối tượng nhìn thấy giao diện web và mua sắm là khách hàng ("customers"), chia động từ "enjoy".'
      },
      3: {
        viFull: 'Khi khách hàng nhìn thấy một món hàng (item) mà họ muốn mua, họ bỏ nó vào giỏ hàng.',
        explain: 'Sau mạo từ số ít "a/an" và có "an" gợi ý trước nguyên âm -> "item" (món hàng/mặt hàng).'
      },
      4: {
        viFull: '...họ bỏ nó vào giỏ hàng (shopping basket) của mình.',
        explain: 'Câu sau nhắc lại "to track the items in the basket" -> cụm "shopping basket" (giỏ hàng).'
      },
      5: {
        viFull: 'Phần mềm sử dụng các tệp nhỏ mà trình duyệt đặt lên máy người dùng, gọi là cookie (cookies), để theo dõi các món trong giỏ.',
        explain: 'Các tệp nhỏ trình duyệt lưu trên máy người dùng để ghi nhớ giỏ hàng được gọi là "cookies".'
      },
      6: {
        viFull: 'Bước tiếp theo là hệ thống (system) xử lý thanh toán.',
        explain: 'Khớp cụm "payment processing system" đã giới thiệu ở đoạn trên ("the payment system").'
      },
      7: {
        viFull: 'Hệ thống này tiếp nhận thông tin khách hàng - địa chỉ giao hàng, số thẻ tín dụng (credit card), v.v.',
        explain: 'Thông tin thanh toán trực tuyến cùng với địa chỉ giao hàng là số thẻ tín dụng ("credit card number").'
      },
      8: {
        viFull: 'Nó xử lý thanh toán và xuất thông tin chi tiết để công ty có thể gửi đơn hàng (order) đi.',
        explain: 'Sau khi thanh toán thành công, công ty sẽ xuất kho và gửi đơn hàng ("send out the order") cho khách.'
      },
      9: {
        viFull: 'Thành phần này phức tạp hơn: tôi phải tích hợp (integrate) nó vào nhiều hệ thống khác nhau...',
        explain: 'Cấu trúc "integrate A into B" (tích hợp thành phần thanh toán vào các hệ thống khác như kế toán).'
      },
      10: {
        viFull: '...để các phần mềm khác, như hệ thống kế toán, có thể tiếp nhận dữ liệu (data) từ đó.',
        explain: 'Sau động từ "accept" cần danh từ chỉ thông tin/dữ liệu giao dịch được truyền qua chuẩn EDI -> "data".'
      }
    }
  };

  CLOZE_DATA.forEach((c) => {
    if (!c.explanations && clozeExplanationsMap[c.id]) {
      c.explanations = clozeExplanationsMap[c.id];
    }
  });

  // Đánh dấu các câu/bài xuất hiện trong phần Ôn tập cuối sách (End-of-Course Revision, tr. 54–66)
  const mcRevisionRefs = {
    'u1-mc-1': 'Câu 26 (Tr. 54)',
    'u1-mc-2': 'Câu 27 (Tr. 54)',
    'u1-mc-12': 'Câu 28 (Tr. 54)',
    'u1-mc-13': 'Câu 29 (Tr. 54)',
    'u1-mc-7': 'Câu 30 (Tr. 54)',
    'u2-mc-2': 'Câu 31 (Tr. 54)',
    'u2-mc-3': 'Câu 32 (Tr. 54)',
    'u2-mc-4': 'Câu 33 (Tr. 54)',
    'u2-mc-20': 'Câu 34 (Tr. 54)',
    'u2-mc-25': 'Câu 35 (Tr. 54–55)',
    'u3-mc-7': 'Câu 36 (Tr. 55)',
    'u3-mc-8': 'Câu 37 (Tr. 55)',
    'u3-mc-19': 'Câu 38 (Tr. 55)',
    'u3-mc-24': 'Câu 39 (Tr. 55)',
    'u3-mc-25': 'Câu 40 (Tr. 55)',
    'u5-mc-4': 'Câu 41 (Tr. 55)',
    'u4-mc-1': 'Câu 42 (Tr. 55)',
    'u4-mc-3': 'Câu 43 (Tr. 55)',
    'u5-mc-9': 'Câu 44 (Tr. 55)',
    'u4-mc-6': 'Câu 45 (Tr. 55)',
    'u4-mc-7': 'Câu 46 (Tr. 56)',
    'u5-mc-13': 'Câu 47 (Tr. 56)',
    'u5-mc-19': 'Câu 48 (Tr. 56)',
    'u5-mc-20': 'Câu 49 (Tr. 56)',
    'u5-mc-22': 'Câu 50 (Tr. 56)',
    'u5-mc-5': 'Câu 51 (Tr. 56)',
    'u4-mc-19': 'Câu 52 (Tr. 56)',
    'u5-mc-15': 'Câu 53 (Tr. 56)',
    'u6-mc-3': 'Câu 54 (Tr. 56)',
    'u6-mc-2': 'Câu 55 (Tr. 56)',
    'u6-mc-7': 'Câu 56 (Tr. 56–57)',
    'u6-mc-9': 'Câu 57 (Tr. 57)',
    'u6-mc-10': 'Câu 58 (Tr. 57)',
    'u6-mc-18': 'Câu 59 (Tr. 57)',
    'u4-mc-9': 'Câu 60 (Tr. 57)',
    'u6-mc-22': 'Câu 61 (Tr. 57)',
    'u6-mc-25': 'Câu 62 (Tr. 57)',
    'u4-mc-13': 'Câu 63 (Tr. 57)',
    'u4-mc-14': 'Câu 64 (Tr. 57)',
    'u4-mc-22': 'Câu 65 (Tr. 57)',
    'u7-mc-5': 'Câu 66 (Tr. 57)',
    'u7-mc-6': 'Câu 67 (Tr. 58)',
    'u7-mc-16': 'Câu 68 (Tr. 58)',
    'u7-mc-24': 'Câu 69 (Tr. 58)',
    'u7-mc-25': 'Câu 70 (Tr. 58)',
    'u8-mc-12': 'Câu 71 (Tr. 58)',
    'u8-mc-3': 'Câu 72 (Tr. 58)',
    'u8-mc-24': 'Câu 73 (Tr. 58)',
    'u8-mc-25': 'Câu 74 (Tr. 58)',
    'u8-mc-19': 'Câu 75 (Tr. 58)'
  };

  MC_DATA.forEach((item) => {
    if (mcRevisionRefs[item.id]) {
      item.inRevision = true;
      item.revisionRef = mcRevisionRefs[item.id];
    }
  });

  const clozeRevisionRefs = {
    'cloze-u1-main': 'Passage 1 (Tr. 59)',
    'cloze-u7-main': 'Passage 2 (Tr. 59-60)',
    'cloze-u8-main': 'Passage 3 (Tr. 60-61)',
    'cloze-u4-bonus': 'Passage 4 (Tr. 61)'
  };
  const clozeRevisionOrders = {
    'cloze-u1-main': 1,
    'cloze-u7-main': 2,
    'cloze-u8-main': 3,
    'cloze-u4-bonus': 4
  };

  CLOZE_DATA.forEach((c) => {
    if (clozeRevisionRefs[c.id]) {
      c.inRevision = true;
      c.revisionRef = clozeRevisionRefs[c.id];
      c.revisionOrder = clozeRevisionOrders[c.id];
    }
  });

  const matchingRevisionRefs = {
    'm1-5': 'Matching 3',
    'm2-3': 'Matching 1',
    'm2-7': 'Matching 1 & 3',
    'm3-1': 'Matching 1',
    'm3-3': 'Matching 1',
    'm3-7': 'Matching 1',
    'm3-8': 'Matching 2',
    'm3-9': 'Matching 3',
    'm4-4': 'Matching 1',
    'm4-8': 'Matching 2',
    'm4-9': 'Matching 3',
    'm4-10': 'Matching 2',
    'm5-3': 'Matching 2',
    'm5-4': 'Matching 1',
    'm5-6': 'Matching 2',
    'm5-7': 'Matching 2',
    'm5-9': 'Matching 2',
    'm6-2': 'Matching 1 & 3',
    'm6-3': 'Matching 3',
    'm6-4': 'Matching 1',
    'm6-7': 'Matching 2',
    'm6-9': 'Matching 3',
    'm7-5': 'Matching 1',
    'm7-8': 'Matching 3',
    'm7-9': 'Matching 2',
    'm8-11': 'Matching 3',
    'm8-17': 'Matching 2',
    'm8-19': 'Matching 3'
  };

  Object.values(MATCHING_DATA).forEach((group) => {
    group.pairs.forEach((p) => {
      if (matchingRevisionRefs[p.id]) {
        p.inRevision = true;
        p.revisionRef = matchingRevisionRefs[p.id];
      }
    });
  });

  const transRevisionRefs = {
    'tr-u1-ev1': 'Anh→Việt #1 (Tr. 63)',
    'tr-u1-ev2': 'Anh→Việt #2 (Tr. 63)',
    'tr-u3-ev4': 'Anh→Việt #3 (Tr. 64)',
    'tr-u3-ev5': 'Anh→Việt #4 (Tr. 64)',
    'tr-u5-ev4': 'Anh→Việt #5 (Tr. 64)',
    'tr-u5-ev5': 'Anh→Việt #6 (Tr. 64)',
    'tr-u6-ev1': 'Anh→Việt #7 (Tr. 64)',
    'tr-u6-ev2': 'Anh→Việt #8 (Tr. 65)',
    'tr-u3-ev1': 'Anh→Việt #9 (Tr. 65)',
    'tr-u3-ev2': 'Anh→Việt #10 (Tr. 65)',
    'tr-u3-ve1': 'Việt→Anh #1 (Tr. 65)',
    'tr-u3-ve2': 'Việt→Anh #2 (Tr. 65)',
    'tr-u3-ve3': 'Việt→Anh #3 (Tr. 65)',
    'tr-u3-ve4': 'Việt→Anh #4 (Tr. 65)',
    'tr-u3-ve5': 'Việt→Anh #5 (Tr. 66)',
    'tr-u1-ve1': 'Việt→Anh #6 (Tr. 66)',
    'tr-u1-ve2': 'Việt→Anh #7 (Tr. 66)',
    'tr-u1-ve3': 'Việt→Anh #8 (Tr. 66)',
    'tr-u1-ve4': 'Việt→Anh #9 (Tr. 66)',
    'tr-u1-ve5': 'Việt→Anh #10 (Tr. 66)'
  };

  TRANSLATION_DATA.forEach((item) => {
    if (transRevisionRefs[item.id]) {
      item.inRevision = true;
      item.revisionRef = transRevisionRefs[item.id];
    }
  });

  // Bảng nối từ tổng hợp cuối sách (End-of-Course Revision Matching 1, 2, 3 — Tr. 61-63)
  const pairIndex = {};
  Object.entries(MATCHING_DATA).forEach(([u, group]) => {
    group.pairs.forEach((p) => {
      pairIndex[p.id] = { ...p, unit: Number(u) };
    });
  });

  function buildRevisionMatchingGroup(key, title, note, ids) {
    const pairs = ids.map((srcId, idx) => {
      const p = pairIndex[srcId];
      if (!p) throw new Error('Missing matching pair id: ' + srcId);
      return {
        id: `${key.replace('rev', 'rm')}-${idx + 1}`,
        unit: p.unit,
        term: p.term,
        termVi: p.termVi,
        def: p.def,
        defVi: p.defVi,
        explain: p.explain,
        inRevision: true,
        revisionRef: p.revisionRef
      };
    });
    return { title, note, pairs };
  }

  globalThis.REVISION_MATCHING_DATA = {
    rev1: buildRevisionMatchingGroup(
      'rev1',
      'End-of-Course Revision • Matching 1 (Trang 61–62)',
      'Tổng hợp 10 thuật ngữ từ Unit 2, 3, 4, 5, 6, 7.',
      ['m2-7', 'm2-3', 'm3-1', 'm3-3', 'm3-7', 'm4-4', 'm5-4', 'm6-4', 'm6-2', 'm7-5']
    ),
    rev2: buildRevisionMatchingGroup(
      'rev2',
      'End-of-Course Revision • Matching 2 (Trang 62)',
      'Tổng hợp 10 thuật ngữ từ Unit 3, 4, 5, 6, 7, 8.',
      ['m3-8', 'm4-8', 'm4-10', 'm5-3', 'm5-9', 'm6-7', 'm5-7', 'm5-6', 'm7-9', 'm8-17']
    ),
    rev3: buildRevisionMatchingGroup(
      'rev3',
      'End-of-Course Revision • Matching 3 (Trang 63)',
      'Lưu ý: Sách trang 63 in nhầm định nghĩa của "Issue tracking system" (ô C) cho mục "9. Diagnose" — bản web dùng định nghĩa chuẩn của Diagnose để bạn học chính xác.',
      ['m6-9', 'm6-3', 'm1-5', 'm2-7', 'm3-9', 'm4-9', 'm6-2', 'm7-8', 'm8-19', 'm8-11']
    )
  };

  // Sắp xếp lại toàn bộ dữ liệu theo thứ tự Unit 1 -> Unit 8
  MC_DATA.sort((a, b) => a.unit - b.unit);
  CLOZE_DATA.sort((a, b) => a.unit - b.unit);
  TRANSLATION_DATA.sort((a, b) => a.unit - b.unit);
})();
