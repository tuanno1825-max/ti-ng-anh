// Dữ liệu ôn tập Bài kiểm tra số 2 - Tiếng Anh CNTT (Unit 3, 4, 5, 6)
// Nguồn: Seft study 1 full.pdf & chủ đề Giáo trình English for Information Technology 2

const VOCAB_DATA = {
  4: [
    { id: 'v4-1', en: 'fields', vi: 'trường dữ liệu', note: 'Các cột trong bảng cơ sở dữ liệu' },
    { id: 'v4-2', en: 'form', vi: 'biểu mẫu', note: 'Dùng để nhập liệu vào CSDL' },
    { id: 'v4-3', en: 'objects', vi: 'đối tượng', note: 'Bảng, biểu mẫu, báo cáo...' },
    { id: 'v4-4', en: 'primary key', vi: 'khóa chính', note: 'Trường duy nhất định danh mỗi bản ghi' },
    { id: 'v4-5', en: 'query the database', vi: 'truy vấn cơ sở dữ liệu', note: 'Lọc/kết hợp dữ liệu từ bảng' },
    { id: 'v4-6', en: 'record', vi: 'bản ghi', note: 'Một hàng dữ liệu trong bảng' },
    { id: 'v4-7', en: 'report', vi: 'báo cáo', note: 'Trình bày/xuất dữ liệu từ CSDL' },
    { id: 'v4-8', en: 'retrieve a record', vi: 'lấy lại một bản ghi', note: 'Truy xuất dữ liệu cụ thể' },
    { id: 'v4-9', en: 'unique', vi: 'duy nhất', note: 'Không trùng lặp' },
    { id: 'v4-10', en: 'cell', vi: 'ô', note: 'Giao điểm giữa hàng và cột trong bảng tính' },
    { id: 'v4-11', en: 'column', vi: 'cột', note: 'Nhóm ô theo chiều dọc' },
    { id: 'v4-12', en: 'formula', vi: 'công thức', note: 'Biểu thức tính toán trong bảng tính' },
    { id: 'v4-13', en: 'row', vi: 'hàng', note: 'Nhóm ô theo chiều ngang' },
    { id: 'v4-14', en: 'value', vi: 'giá trị', note: 'Dữ liệu số hoặc chữ trong ô' },
    { id: 'v4-15', en: 'worksheet', vi: 'bảng tính (trang tính)', note: 'Một trang trong tệp bảng tính' },
    { id: 'v4-16', en: 'NAS (network attached storage) device', vi: 'Thiết bị NAS (lưu trữ gắn mạng)', note: 'Thiết bị lưu trữ chia sẻ qua mạng' },
    { id: 'v4-17', en: 'Setting permissions', vi: 'Cài đặt quyền truy cập', note: 'Phân quyền người dùng hệ thống' },
    { id: 'v4-18', en: 'Graphics tablet', vi: 'Bảng vẽ đồ họa', note: 'Thiết bị ngoại vi nhập nét vẽ' },
    { id: 'v4-19', en: 'Stylus', vi: 'Bút cảm ứng', note: 'Bút dùng cho bảng vẽ/màn hình cảm ứng' },
    { id: 'v4-20', en: 'Formulae', vi: 'Công thức (số nhiều)', note: 'Số nhiều của formula' },
    { id: 'v4-21', en: 'Function', vi: 'Hàm', note: 'Hàm dựng sẵn như SUM, IF...' },
    { id: 'v4-22', en: 'a database management system (DBMS)', vi: 'hệ thống quản lý cơ sở dữ liệu (DBMS)', note: 'Phần mềm tương tác với CSDL' },
    { id: 'v4-23', en: 'Deploying software', vi: 'Triển khai phần mềm', note: 'Cài đặt và đưa phần mềm vào sử dụng' },
    { id: 'v4-24', en: 'Spreadsheets', vi: 'Bảng tính', note: 'Công cụ như Excel, Google Sheets' },
    { id: 'v4-25', en: 'Network attached storage', vi: 'Lưu trữ gắn mạng', note: 'Viết tắt: NAS' },
    { id: 'v4-26', en: 'Database', vi: 'Cơ sở dữ liệu', note: 'Tập hợp dữ liệu có tổ chức' },
    { id: 'v4-27', en: 'Database system', vi: 'Hệ thống cơ sở dữ liệu', note: 'Hệ thống lưu trữ và quản lý dữ liệu' },
    { id: 'v4-28', en: 'Administration', vi: 'Quản trị', note: 'Quản lý, bảo trì hệ thống' }
  ],
  5: [
    { id: 'v5-1', en: 'web hosting', vi: 'lưu trữ web', note: 'Dịch vụ giúp website hoạt động trên Internet' },
    { id: 'v5-2', en: 'purchase', vi: 'mua', note: 'Mua sản phẩm hoặc dịch vụ' },
    { id: 'v5-3', en: 'dedicated hosting', vi: 'lưu trữ riêng', note: 'Máy chủ dành riêng cho một tổ chức/người dùng' },
    { id: 'v5-4', en: 'guarantee', vi: 'đảm bảo, bảo hành', note: 'Cam kết chất lượng hoặc hoàn tiền' },
    { id: 'v5-5', en: 'uptime', vi: 'thời gian hoạt động', note: 'Tỷ lệ thời gian hệ thống chạy ổn định' },
    { id: 'v5-6', en: 'bandwidth', vi: 'băng thông', note: 'Lượng dữ liệu truyền qua mạng trong một khoảng thời gian' },
    { id: 'v5-7', en: 'license', vi: 'giấy phép', note: 'Quyền sử dụng phần mềm hợp pháp' },
    { id: 'v5-8', en: 'standard', vi: 'tiêu chuẩn', note: 'Mức chuẩn ngành hoặc gói tiêu chuẩn' },
    { id: 'v5-9', en: 'minimum', vi: 'tối thiểu', note: 'Mức thấp nhất yêu cầu' },
    { id: 'v5-10', en: 'maximum', vi: 'tối đa', note: 'Mức cao nhất cho phép' },
    { id: 'v5-11', en: 'set-up fee', vi: 'phí cài đặt', note: 'Chi phí thiết lập ban đầu' },
    { id: 'v5-12', en: 'monthly fee', vi: 'phí hàng tháng', note: 'Khoản phí trả định kỳ mỗi tháng' },
    { id: 'v5-13', en: 'reasonable', vi: 'hợp lý', note: 'Giá cả phải chăng' },
    { id: 'v5-14', en: 'accessory', vi: 'phụ kiện', note: 'Ốp lưng, tai nghe, cáp...' },
    { id: 'v5-15', en: 'extended cables', vi: 'dây cáp mở rộng', note: 'Cáp nối dài khoảng cách thiết bị' },
    { id: 'v5-16', en: 'spare battery', vi: 'pin dự phòng', note: 'Pin thay thế khi pin chính hỏng/hết' },
    { id: 'v5-17', en: 'quotation', vi: 'báo giá', note: 'Văn bản cho biết chi phí dự kiến' },
    { id: 'v5-18', en: 'total cost of ownership (TCO)', vi: 'tổng chi phí sở hữu', note: 'Toàn bộ chi phí trong suốt vòng đời sản phẩm' },
    { id: 'v5-19', en: 'initial cost', vi: 'chi phí ban đầu', note: 'Khoản tiền bỏ ra lúc mới mua' },
    { id: 'v5-20', en: 'pricing model', vi: 'mô hình định giá', note: 'Cách tính giá phần mềm/dịch vụ' },
    { id: 'v5-21', en: 'major version', vi: 'phiên bản chính', note: 'Bản cập nhật lớn (thường mất phí ở mô hình truyền thống)' },
    { id: 'v5-22', en: 'minor version', vi: 'phiên bản phụ', note: 'Bản cập nhật nhỏ' },
    { id: 'v5-23', en: 'trial period', vi: 'thời gian dùng thử', note: 'Thời gian trải nghiệm trước khi mua' },
    { id: 'v5-24', en: 'tiered pricing model', vi: 'mô hình định giá phân tầng', note: 'Nhiều gói giá khác nhau theo tính năng' },
    { id: 'v5-25', en: 'computer aided design (CAD)', vi: 'thiết kế có sử dụng máy tính', note: 'Phần mềm thiết kế kỹ thuật, kiến trúc' },
    { id: 'v5-26', en: 'drawing tools', vi: 'công cụ vẽ', note: 'Công cụ hỗ trợ phác thảo/thiết kế' },
    { id: 'v5-27', en: 'compatibility', vi: 'khả năng tương thích', note: 'Khả năng làm việc tốt với hệ thống/định dạng khác' },
    { id: 'v5-28', en: 'purpose', vi: 'mục đích', note: 'Mục tiêu sử dụng' },
    { id: 'v5-29', en: 'recommend', vi: 'giới thiệu, tiến cử (khuyến nghị)', note: 'Đề xuất lựa chọn phù hợp' },
    { id: 'v5-30', en: 'CMS (Content Management System)', vi: 'hệ thống quản lý nội dung', note: 'Hệ thống tạo và quản lý nội dung web' },
    { id: 'v5-31', en: 'superior', vi: 'vượt trội', note: 'Tốt hơn hẳn so với lựa chọn khác' },
    { id: 'v5-32', en: 'subscription pricing', vi: 'định giá theo thuê bao', note: 'Trả phí định kỳ hàng tháng/năm (SaaS)' }
  ],
  6: [
    { id: 'v6-1', en: 'Instant messaging', vi: 'Nhắn tin tức thời', note: 'Trao đổi tin nhắn thời gian thực' },
    { id: 'v6-2', en: 'Forum', vi: 'Diễn đàn', note: 'Nơi thảo luận theo chủ đề' },
    { id: 'v6-3', en: 'Document management', vi: 'Quản lý tài liệu', note: 'Lưu trữ và quản lý văn bản điện tử' },
    { id: 'v6-4', en: 'Speech-to-text', vi: 'Chuyển giọng nói thành văn bản', note: 'Nhận dạng tiếng nói sang chữ' },
    { id: 'v6-5', en: 'Text-to-speech', vi: 'Chuyển văn bản thành giọng nói', note: 'Đọc văn bản thành âm thanh' },
    { id: 'v6-6', en: 'Dedicated room', vi: 'Phòng chuyên dụng', note: 'Phòng thiết kế riêng cho họp trực tuyến' },
    { id: 'v6-7', en: 'Videophones', vi: 'Điện thoại video', note: 'Thiết bị gọi điện có hình' },
    { id: 'v6-8', en: 'Video conferencing', vi: 'Hội nghị truyền hình', note: 'Họp trực tuyến có hình ảnh và âm thanh' },
    { id: 'v6-9', en: 'Data compression', vi: 'Nén dữ liệu', note: 'Giảm kích thước tập tin/luồng dữ liệu' },
    { id: 'v6-10', en: 'E-commerce', vi: 'Thương mại điện tử', note: 'Mua bán hàng hóa/dịch vụ qua mạng' },
    { id: 'v6-11', en: 'User interface', vi: 'Giao diện người dùng', note: 'Phần hiển thị để người dùng tương tác' },
    { id: 'v6-12', en: 'Integrate', vi: 'Tích hợp', note: 'Kết nối các hệ thống lại với nhau' },
    { id: 'v6-13', en: 'Acronym', vi: 'Từ viết tắt', note: 'Từ ghép bởi các chữ cái đầu (VD: EDI, MCU)' },
    { id: 'v6-14', en: 'Shopping basket', vi: 'Giỏ hàng', note: 'Nơi lưu các mặt hàng định mua trên web' },
    { id: 'v6-15', en: 'Enterprise social media', vi: 'Mạng xã hội doanh nghiệp', note: 'Nền tảng giao tiếp, cộng tác nội bộ công ty' },
    { id: 'v6-16', en: 'E-wallet / digital wallet', vi: 'Ví điện tử', note: 'Lưu thông tin thanh toán điện tử' },
    { id: 'v6-17', en: 'NFC (Near Field Communication)', vi: 'Giao tiếp tầm ngắn (trường gần)', note: 'Kết nối không dây cự ly rất gần' },
    { id: 'v6-18', en: 'Flexibility', vi: 'Tính linh hoạt', note: 'Khả năng thích ứng nhiều tình huống' },
    { id: 'v6-19', en: 'Control panels', vi: 'Bảng điều khiển', note: 'Giao diện giám sát và điều chỉnh thiết bị' },
    { id: 'v6-20', en: 'High-definition monitors', vi: 'Màn hình độ phân giải cao', note: 'Hiển thị hình ảnh sắc nét (HD)' },
    { id: 'v6-21', en: 'Local participants', vi: 'Người tham gia tại chỗ', note: 'Người họp trực tiếp tại phòng' },
    { id: 'v6-22', en: 'Remote participants', vi: 'Người tham gia từ xa', note: 'Người tham gia từ địa điểm khác' },
    { id: 'v6-23', en: 'MCU (Multipoint control unit)', vi: 'Bộ điều khiển đa điểm', note: 'Thiết bị kết nối nhiều điểm cầu họp video' },
    { id: 'v6-24', en: 'Delivery address', vi: 'Địa chỉ giao hàng', note: 'Thông tin nơi nhận đơn hàng TMĐT' },
    { id: 'v6-25', en: 'Accounting', vi: 'Kế toán', note: 'Bộ phận quản lý sổ sách tài chính' },
    { id: 'v6-26', en: 'Components', vi: 'Thành phần', note: 'Các bộ phận cấu thành một hệ thống' },
    { id: 'v6-27', en: 'EDI (Electronic Data Interchange)', vi: 'Trao đổi dữ liệu điện tử', note: 'Định dạng chuẩn trao đổi dữ liệu doanh nghiệp' },
    { id: 'v6-28', en: 'B2B (business-to-business)', vi: 'Doanh nghiệp với doanh nghiệp', note: 'Giao dịch giữa các công ty' },
    { id: 'v6-29', en: 'B2C (business-to-consumer)', vi: 'Doanh nghiệp với người tiêu dùng', note: 'Bán hàng trực tiếp tới khách lẻ' }
  ]
};

const MC_DATA = [
  // ================= UNIT 4 (25 câu nguyên văn Review Unit 4 - Self study) =================
  {
    id: 'u4-mc-1',
    unit: 4,
    source: 'Unit 4 - Câu 1',
    q: 'What term describes a single rectangular box in a spreadsheet?',
    vi: 'Thuật ngữ nào mô tả một ô hình chữ nhật đơn lẻ trong bảng tính?',
    options: ['row', 'column', 'cell', 'value'],
    answer: 2,
    explain: 'Cell (ô) là một ô hình chữ nhật đơn lẻ, giao điểm giữa hàng (row) và cột (column) trong bảng tính.'
  },
  {
    id: 'u4-mc-2',
    unit: 4,
    source: 'Unit 4 - Câu 2',
    q: 'What is the main function of a primary key in a database?',
    vi: 'Chức năng chính của khóa chính (primary key) trong cơ sở dữ liệu là gì?',
    options: ['To query the database', 'To store values', 'To uniquely identify records', 'To generate reports'],
    answer: 2,
    explain: 'Primary key (khóa chính) dùng để định danh duy nhất cho mỗi bản ghi (To uniquely identify records).'
  },
  {
    id: 'u4-mc-3',
    unit: 4,
    source: 'Unit 4 - Câu 3',
    q: 'Which component is used to input drawings directly into a computer?',
    vi: 'Thiết bị/thành phần nào được dùng để nhập trực tiếp bản vẽ vào máy tính?',
    options: ['Spreadsheets', 'Stylus', 'NAS device', 'Microsoft Access'],
    answer: 1,
    explain: 'Stylus (bút cảm ứng) được dùng để nhập nét vẽ trực tiếp vào máy tính hoặc bảng vẽ đồ họa.'
  },
  {
    id: 'u4-mc-4',
    unit: 4,
    source: 'Unit 4 - Câu 4',
    q: 'What is a vertical set of cells in a spreadsheet called?',
    vi: 'Một tập hợp các ô xếp theo chiều dọc trong bảng tính được gọi là gì?',
    options: ['row', 'column', 'cell', 'formula'],
    answer: 1,
    explain: 'Column (cột) là nhóm các ô xếp theo chiều dọc (vertical); row (hàng) là theo chiều ngang.'
  },
  {
    id: 'u4-mc-5',
    unit: 4,
    source: 'Unit 4 - Câu 5',
    q: 'What term is used for a collection of formulas in a spreadsheet?',
    vi: 'Thuật ngữ nào được dùng cho tập hợp nhiều công thức (số nhiều) trong bảng tính?',
    options: ['formulae', 'value', 'record', 'primary key'],
    answer: 0,
    explain: 'Formulae là dạng số nhiều của formula (công thức).'
  },
  {
    id: 'u4-mc-6',
    unit: 4,
    source: 'Unit 4 - Câu 6',
    q: 'What describes a horizontal group of cells in a table?',
    vi: 'Thuật ngữ nào mô tả một nhóm ô nằm theo chiều ngang trong bảng?',
    options: ['column', 'row', 'formula', 'cell'],
    answer: 1,
    explain: 'Row (hàng) là nhóm các ô xếp theo chiều ngang (horizontal).'
  },
  {
    id: 'u4-mc-7',
    unit: 4,
    source: 'Unit 4 - Câu 7',
    q: 'Which of these is essential for ensuring unique entries in a database?',
    vi: 'Yếu tố nào sau đây thiết yếu để đảm bảo các mục nhập là duy nhất trong cơ sở dữ liệu?',
    options: ['record', 'primary key', 'worksheet', 'retrieve a record'],
    answer: 1,
    explain: 'Primary key (khóa chính) đảm bảo mỗi bản ghi là duy nhất và không trùng lặp.'
  },
  {
    id: 'u4-mc-8',
    unit: 4,
    source: 'Unit 4 - Câu 8',
    q: 'Which action allows data to be requested from a database?',
    vi: 'Hành động nào cho phép yêu cầu/trích xuất dữ liệu từ cơ sở dữ liệu?',
    options: ['deploy software', 'query the database', 'record data', 'set permissions'],
    answer: 1,
    explain: 'Query the database = truy vấn cơ sở dữ liệu để lấy hoặc lọc dữ liệu theo yêu cầu.'
  },
  {
    id: 'u4-mc-9',
    unit: 4,
    source: 'Unit 4 - Câu 9',
    q: 'What device provides centralized storage accessible over a network?',
    vi: 'Thiết bị nào cung cấp bộ nhớ lưu trữ tập trung có thể truy cập qua mạng?',
    options: ['NAS device', 'Graphics tablet', 'Stylus', 'Formula'],
    answer: 0,
    explain: 'NAS (Network Attached Storage) là thiết bị lưu trữ gắn mạng dùng để lưu trữ tập trung và chia sẻ qua mạng.'
  },
  {
    id: 'u4-mc-10',
    unit: 4,
    source: 'Unit 4 - Câu 10',
    q: 'Which of the following best describes a function in a spreadsheet?',
    vi: 'Mô tả nào sau đây đúng nhất về một hàm (function) trong bảng tính?',
    options: ['a calculation based on inputs', 'a method for querying a database', 'a device for storing data', 'a record retrieval tool'],
    answer: 0,
    explain: 'Function (hàm, như SUM, IF...) thực hiện phép tính dựa trên các giá trị đầu vào (a calculation based on inputs).'
  },
  {
    id: 'u4-mc-11',
    unit: 4,
    source: 'Unit 4 - Câu 11',
    q: 'What term refers to the act of restricting or granting access to resources?',
    vi: 'Thuật ngữ nào chỉ hành động giới hạn hoặc cấp quyền truy cập vào tài nguyên?',
    options: ['function', 'primary key', 'setting permissions', 'formulae'],
    answer: 2,
    explain: 'Setting permissions (cài đặt quyền truy cập) dùng để cấp hoặc hạn chế quyền vào dữ liệu/tài nguyên.'
  },
  {
    id: 'u4-mc-12',
    unit: 4,
    source: 'Unit 4 - Câu 12',
    q: 'What is the purpose of deploying software?',
    vi: 'Mục đích của việc triển khai phần mềm (deploying software) là gì?',
    options: ['To input data into a worksheet', 'To enable a system or application to be used', 'To store data in a cell', 'To manage a database system'],
    answer: 1,
    explain: 'Deploying software là cài đặt và đưa hệ thống/ứng dụng vào sẵn sàng sử dụng (To enable a system or application to be used).'
  },
  {
    id: 'u4-mc-13',
    unit: 4,
    source: 'Unit 4 - Câu 13',
    q: 'What describes a single piece of data in a database table?',
    vi: 'Từ nào mô tả một mẩu/mục dữ liệu đơn lẻ (một hàng) trong bảng cơ sở dữ liệu?',
    options: ['cell', 'record', 'formula', 'function'],
    answer: 1,
    explain: 'Trong bảng cơ sở dữ liệu, mỗi bản ghi (record) là một mục dữ liệu đơn lẻ.'
  },
  {
    id: 'u4-mc-14',
    unit: 4,
    source: 'Unit 4 - Câu 14',
    q: 'Which term refers to a set of rules applied to calculate or manipulate data?',
    vi: 'Thuật ngữ nào chỉ một tập hợp quy tắc được áp dụng để tính toán hoặc xử lý dữ liệu?',
    options: ['report', 'formula', 'column', 'retrieve a record'],
    answer: 1,
    explain: 'Formula (công thức) là biểu thức quy tắc dùng để tính toán hoặc xử lý dữ liệu.'
  },
  {
    id: 'u4-mc-15',
    unit: 4,
    source: 'Unit 4 - Câu 15',
    q: 'What is required to retrieve specific data from a database?',
    vi: 'Cần làm gì để lấy lại dữ liệu cụ thể từ cơ sở dữ liệu?',
    options: ['NAS device', 'function', 'query the database', 'worksheet'],
    answer: 2,
    explain: 'Để lấy dữ liệu cụ thể từ CSDL, bạn cần truy vấn cơ sở dữ liệu (query the database).'
  },
  {
    id: 'u4-mc-16',
    unit: 4,
    source: 'Unit 4 - Câu 16',
    q: 'What is the primary purpose of a spreadsheet?',
    vi: 'Mục đích chính của bảng tính (spreadsheet) là gì?',
    options: ['To store data in a structured format', 'To retrieve records from a database', 'To deploy software', 'To set permissions'],
    answer: 0,
    explain: 'Spreadsheet (bảng tính) dùng để lưu trữ và tổ chức dữ liệu theo định dạng có cấu trúc hàng/cột (structured format).'
  },
  {
    id: 'u4-mc-17',
    unit: 4,
    source: 'Unit 4 - Câu 17',
    q: 'What describes a collection of rows and columns in a spreadsheet?',
    vi: 'Thuật ngữ nào mô tả một tập hợp gồm các hàng và cột trong bảng tính?',
    options: ['record', 'worksheet', 'value', 'report'],
    answer: 1,
    explain: 'Worksheet (trang tính/bảng tính) là một lưới gồm nhiều hàng (rows) và cột (columns).'
  },
  {
    id: 'u4-mc-18',
    unit: 4,
    source: 'Unit 4 - Câu 18',
    q: 'Which device is typically used to interact with a graphics tablet?',
    vi: 'Thiết bị nào thường được dùng để tương tác với bảng vẽ đồ họa (graphics tablet)?',
    options: ['NAS device', 'Stylus', 'primary key', 'Microsoft Access'],
    answer: 1,
    explain: 'Stylus (bút cảm ứng) là bút chuyên dụng đi kèm với bảng vẽ đồ họa (graphics tablet).'
  },
  {
    id: 'u4-mc-19',
    unit: 4,
    source: 'Unit 4 - Câu 19',
    q: 'What is necessary to protect sensitive data in a system?',
    vi: 'Điều gì là cần thiết để bảo vệ dữ liệu nhạy cảm trong một hệ thống?',
    options: ['setting permissions', 'unique records', 'deploy software', 'query the database'],
    answer: 0,
    explain: 'Setting permissions (cài đặt quyền truy cập) giúp kiểm soát ai được xem/sửa dữ liệu nhạy cảm.'
  },
  {
    id: 'u4-mc-20',
    unit: 4,
    source: 'Unit 4 - Câu 20',
    q: 'Which of the following is a system for managing data in a relational format?',
    vi: 'Hệ thống nào sau đây dùng để quản lý dữ liệu theo định dạng quan hệ?',
    options: ['Database Management System (DBMS)', 'Stylus', 'Network attached storage', 'Function'],
    answer: 0,
    explain: 'DBMS (Hệ quản trị cơ sở dữ liệu) quản lý dữ liệu có cấu trúc/quan hệ.'
  },
  {
    id: 'u4-mc-21',
    unit: 4,
    source: 'Unit 4 - Câu 21',
    q: 'What is a common use for a NAS device in an office environment?',
    vi: 'Công dụng phổ biến của thiết bị NAS trong môi trường văn phòng là gì?',
    options: ['Storing and sharing large files across the network', 'Querying the database', 'Drawing and designing graphics', 'Deploying software'],
    answer: 0,
    explain: 'NAS dùng để lưu trữ và chia sẻ các tệp dung lượng lớn qua mạng nội bộ (Storing and sharing large files across the network).'
  },
  {
    id: 'u4-mc-22',
    unit: 4,
    source: 'Unit 4 - Câu 22',
    q: 'Which action would you perform to access a specific record from a database?',
    vi: 'Bạn sẽ thực hiện hành động nào để truy cập một bản ghi cụ thể từ cơ sở dữ liệu?',
    options: ['Retrieve a record', 'Deploy software', 'Input data into a cell', 'Set permissions'],
    answer: 0,
    explain: 'Retrieve a record = lấy lại/truy xuất một bản ghi cụ thể.'
  },
  {
    id: 'u4-mc-23',
    unit: 4,
    source: 'Unit 4 - Câu 23',
    q: 'What is used to perform complex calculations automatically in a spreadsheet?',
    vi: 'Công cụ nào được dùng để thực hiện các phép tính phức tạp một cách tự động trong bảng tính?',
    options: ['function', 'report', 'primary key', 'query the database'],
    answer: 0,
    explain: 'Function (hàm) thực hiện các phép tính phức tạp tự động trong bảng tính.'
  },
  {
    id: 'u4-mc-24',
    unit: 4,
    source: 'Unit 4 - Câu 24',
    q: 'Which software tool would you use to create and manage a relational database?',
    vi: 'Công cụ phần mềm nào bạn sẽ dùng để tạo và quản lý cơ sở dữ liệu quan hệ?',
    options: ['Microsoft Access', 'Graphics tablet', 'Stylus', 'Network attached storage'],
    answer: 0,
    explain: 'Microsoft Access là phần mềm quản trị cơ sở dữ liệu quan hệ (RDBMS) phổ biến trong bộ Microsoft Office.'
  },
  {
    id: 'u4-mc-25',
    unit: 4,
    source: 'Unit 4 - Câu 25',
    q: 'What describes the role of administration in a database system?',
    vi: 'Mô tả nào đúng về vai trò của công tác quản trị (administration) trong hệ thống cơ sở dữ liệu?',
    options: ['Managing user access and database structure', 'Creating formulas in a spreadsheet', 'Deploying software applications', 'Drawing with a stylus on a tablet'],
    answer: 0,
    explain: 'Administration trong hệ thống CSDL là quản lý quyền truy cập của người dùng và cấu trúc cơ sở dữ liệu.'
  },

  // ================= UNIT 5 (25 câu nguyên văn từ Seft study 1 full.pdf tr. 27-30) =================
  {
    id: 'u5-mc-1',
    unit: 5,
    source: 'Unit 5 - Câu 1',
    q: 'Our company is looking for a reliable ________ to host our website.',
    vi: 'Công ty chúng tôi đang tìm kiếm một dịch vụ ________ đáng tin cậy để lưu trữ trang web của mình.',
    options: ['uptime', 'web hosting', 'consumer', 'accessory'],
    answer: 1,
    explain: 'Web hosting (dịch vụ lưu trữ web) là dịch vụ giúp lưu trữ và vận hành trang web trên Internet.'
  },
  {
    id: 'u5-mc-2',
    unit: 5,
    source: 'Unit 5 - Câu 2',
    q: 'Before making a decision, it is important to ________ the prices of different service providers.',
    vi: 'Trước khi đưa ra quyết định, điều quan trọng là phải ________ giá của các nhà cung cấp dịch vụ khác nhau.',
    options: ['compare', 'purchase', 'guarantee', 'recommend'],
    answer: 0,
    explain: 'Compare (so sánh) giá cả giữa các nhà cung cấp trước khi chọn mua.'
  },
  {
    id: 'u5-mc-3',
    unit: 5,
    source: 'Unit 5 - Câu 3',
    q: 'She decided to ________ a new laptop for her work.',
    vi: 'Cô ấy quyết định ________ một chiếc máy tính xách tay mới cho công việc của mình.',
    options: ['purchase', 'recommend', 'compare', 'guarantee'],
    answer: 0,
    explain: 'Purchase = mua (từ vựng số 2 của Unit 5).'
  },
  {
    id: 'u5-mc-4',
    unit: 5,
    source: 'Unit 5 - Câu 4',
    q: '________ provides private hosting resources exclusively for one user or organization.',
    vi: '________ cung cấp tài nguyên lưu trữ riêng biệt dành độc quyền cho một người dùng hoặc tổ chức.',
    options: ['share-hosting', 'Dedicated hosting', 'Uptime', 'Monthly fee'],
    answer: 1,
    explain: 'Dedicated hosting (lưu trữ riêng) dành toàn bộ tài nguyên máy chủ cho một khách hàng duy nhất.'
  },
  {
    id: 'u5-mc-5',
    unit: 5,
    source: 'Unit 5 - Câu 5',
    q: 'The company offers a money-back ________ if the service does not meet expectations.',
    vi: 'Công ty đưa ra ________ hoàn tiền nếu dịch vụ không đáp ứng được kỳ vọng.',
    options: ['quotation', 'accessory', 'guarantee', 'license'],
    answer: 2,
    explain: 'Money-back guarantee = cam kết/bảo đảm hoàn tiền.'
  },
  {
    id: 'u5-mc-6',
    unit: 5,
    source: 'Unit 5 - Câu 6',
    q: '________ is a measure of the time a system is operational and available.',
    vi: '________ là thước đo khoảng thời gian một hệ thống hoạt động và sẵn sàng phục vụ.',
    options: ['Uptime', 'Bandwidth', 'Standard', 'Initial cost'],
    answer: 0,
    explain: 'Uptime = thời gian hệ thống hoạt động liên tục không bị gián đoạn.'
  },
  {
    id: 'u5-mc-7',
    unit: 5,
    source: 'Unit 5 - Câu 7',
    q: 'Higher ________ allows for faster data transfer and better performance.',
    vi: '________ cao hơn cho phép truyền dữ liệu nhanh hơn và hiệu suất tốt hơn.',
    options: ['uptime', 'bandwidth', 'set-up fee', 'trial period'],
    answer: 1,
    explain: 'Bandwidth (băng thông) càng cao thì tốc độ truyền tải dữ liệu càng nhanh.'
  },
  {
    id: 'u5-mc-8',
    unit: 5,
    source: 'Unit 5 - Câu 8',
    q: 'Each device connected to the internet has a unique ________.',
    vi: 'Mỗi thiết bị kết nối Internet đều có một ________ duy nhất.',
    options: ['major version', 'licence', 'IP address', 'drawing tools'],
    answer: 2,
    explain: 'Mỗi thiết bị trên mạng Internet được định danh bằng một địa chỉ IP (IP address) duy nhất.'
  },
  {
    id: 'u5-mc-9',
    unit: 5,
    source: 'Unit 5 - Câu 9',
    q: 'You need a ________ to use this software legally.',
    vi: 'Bạn cần có ________ để sử dụng phần mềm này một cách hợp pháp.',
    options: ['license', 'purpose', 'monthly fee', 'standard'],
    answer: 0,
    explain: 'License (giấy phép bản quyền) cho phép sử dụng phần mềm hợp pháp.'
  },
  {
    id: 'u5-mc-10',
    unit: 5,
    source: 'Unit 5 - Câu 10',
    q: 'This product meets the industry ________ for safety and quality.',
    vi: 'Sản phẩm này đáp ứng ________ của ngành về an toàn và chất lượng.',
    options: ['maximum', 'standard', 'compatibility', 'purpose'],
    answer: 1,
    explain: 'Industry standard = tiêu chuẩn của ngành.'
  },
  {
    id: 'u5-mc-11',
    unit: 5,
    source: 'Unit 5 - Câu 11',
    q: 'The ________ capacity of this device is 1 TB.',
    vi: 'Dung lượng ________ của thiết bị này là 1 TB.',
    options: ['minimum', 'maximum', 'initial cost', 'purpose'],
    answer: 1,
    explain: 'Maximum capacity = dung lượng tối đa (1 TB).'
  },
  {
    id: 'u5-mc-12',
    unit: 5,
    source: 'Unit 5 - Câu 12',
    q: 'There is a ________ for installing the new software on your system.',
    vi: 'Có một khoản ________ cho việc cài đặt phần mềm mới lên hệ thống của bạn.',
    options: ['set-up fee', 'monthly fee', 'regular fee', 'money'],
    answer: 0,
    explain: 'Set-up fee = phí cài đặt ban đầu.'
  },
  {
    id: 'u5-mc-13',
    unit: 5,
    source: 'Unit 5 - Câu 13',
    q: 'The ________ for this subscription service is $10.',
    vi: '________ cho dịch vụ thuê bao này là 10 đô la.',
    options: ['IP address', 'monthly fee', 'drawing tools', 'standard'],
    answer: 1,
    explain: 'Dịch vụ thuê bao (subscription service) thường trả theo monthly fee (phí hàng tháng).'
  },
  {
    id: 'u5-mc-14',
    unit: 5,
    source: 'Unit 5 - Câu 14',
    q: 'The price of this product is quite ________ compared to its features.',
    vi: 'Giá của sản phẩm này khá ________ so với các tính năng của nó.',
    options: ['standard', 'reasonable', 'extended cables', 'maximum'],
    answer: 1,
    explain: 'Reasonable price = mức giá hợp lý.'
  },
  {
    id: 'u5-mc-15',
    unit: 5,
    source: 'Unit 5 - Câu 15',
    q: 'This phone comes with several ________, including a case and earphones.',
    vi: 'Chiếc điện thoại này đi kèm với nhiều ________, bao gồm ốp lưng và tai nghe.',
    options: ['total cost of ownership quotation', 'major version', 'accessories', 'set-up fee'],
    answer: 2,
    explain: 'Accessories (phụ kiện) bao gồm ốp lưng (case), tai nghe (earphones)...'
  },
  {
    id: 'u5-mc-16',
    unit: 5,
    source: 'Unit 5 - Câu 16',
    q: 'We need ________ to connect the devices that are far apart.',
    vi: 'Chúng tôi cần ________ để kết nối các thiết bị đặt cách xa nhau.',
    options: ['set-up fee', 'extended cable', 'cost of ownership', 'IP address'],
    answer: 1,
    explain: 'Extended cable (dây cáp mở rộng/nối dài) dùng khi các thiết bị ở xa nhau.'
  },
  {
    id: 'u5-mc-17',
    unit: 5,
    source: 'Unit 5 - Câu 17',
    q: "It's always good to have a ________ in case the original one fails.",
    vi: 'Luôn rất hữu ích khi có một ________ phòng trường hợp cái ban đầu bị hỏng.',
    options: ['monthly fee', 'headset', 'mouse', 'spare battery'],
    answer: 3,
    explain: 'Spare battery (pin dự phòng) dùng để thay thế khi pin gốc gặp sự cố.'
  },
  {
    id: 'u5-mc-18',
    unit: 5,
    source: 'Unit 5 - Câu 18',
    q: 'Make sure to bring your phone ________ when you travel.',
    vi: 'Hãy đảm bảo mang theo ________ điện thoại khi bạn đi du lịch.',
    options: ['license', 'charger', 'maximum', 'trial period'],
    answer: 1,
    explain: 'Phone charger = bộ sạc điện thoại.'
  },
  {
    id: 'u5-mc-19',
    unit: 5,
    source: 'Unit 5 - Câu 19',
    q: 'Please send us a ________ for the project by the end of the week.',
    vi: 'Vui lòng gửi cho chúng tôi một ________ cho dự án trước cuối tuần này.',
    options: ['quotation', 'uptime', 'guarantee', 'drawing tools'],
    answer: 0,
    explain: 'Quotation = bảng báo giá cho dự án.'
  },
  {
    id: 'u5-mc-20',
    unit: 5,
    source: 'Unit 5 - Câu 20',
    q: 'The ________ includes all expenses over the lifetime of the asset.',
    vi: '________ bao gồm toàn bộ các khoản chi phí trong suốt vòng đời của tài sản.',
    options: ['total cost of ownership', 'dedicated hosting', 'pricing model', 'set-up fee'],
    answer: 0,
    explain: 'Total cost of ownership (TCO - Tổng chi phí sở hữu) tính mọi chi phí trong suốt thời gian sử dụng.'
  },
  {
    id: 'u5-mc-21',
    unit: 5,
    source: 'Unit 5 - Câu 21',
    q: 'The ________ of this equipment is quite high, but it will save money in the long run.',
    vi: '________ của thiết bị này khá cao, nhưng nó sẽ tiết kiệm tiền về lâu dài.',
    options: ['minor version', 'initial cost', 'set-up fee', 'uptime'],
    answer: 1,
    explain: 'Initial cost (chi phí ban đầu) cao nhưng tiết kiệm chi phí vận hành dài hạn.'
  },
  {
    id: 'u5-mc-22',
    unit: 5,
    source: 'Unit 5 - Câu 22',
    q: 'In ________, there are at least two levels in which each level has a different price and may have a different feature set.',
    vi: 'Trong ________, có ít nhất hai cấp độ mà mỗi cấp độ có mức giá khác nhau và có thể có bộ tính năng khác nhau.',
    options: ['Tiered pricing', 'Freemium pricing', 'Subscription pricing', 'Traditional pricing'],
    answer: 0,
    explain: 'Tiered pricing (định giá phân tầng) chia sản phẩm thành các gói/cấp độ giá và tính năng khác nhau.'
  },
  {
    id: 'u5-mc-23',
    unit: 5,
    source: 'Unit 5 - Câu 23',
    q: 'In ________, the buyer pays a regular fee, usually monthly, to use the software.',
    vi: 'Trong ________, người mua trả một khoản phí định kỳ, thường là hàng tháng, để sử dụng phần mềm.',
    options: ['Tiered pricing', 'Freemium pricing', 'Subscription pricing', 'freeware'],
    answer: 2,
    explain: 'Subscription pricing (định giá thuê bao) yêu cầu trả phí định kỳ hàng tháng/năm.'
  },
  {
    id: 'u5-mc-24',
    unit: 5,
    source: 'Unit 5 - Câu 24',
    q: '________ has large updates that have a price and small updates that are free.',
    vi: '________ có các bản cập nhật lớn tính phí và các bản cập nhật nhỏ miễn phí.',
    options: ['freeware', 'Freemium pricing', 'Subscription pricing', 'Traditional pricing'],
    answer: 3,
    explain: 'Traditional pricing (định giá truyền thống): mua bản chính, các bản vá nhỏ (minor) miễn phí còn nâng cấp lớn (major) phải trả tiền.'
  },
  {
    id: 'u5-mc-25',
    unit: 5,
    source: 'Unit 5 - Câu 25',
    q: 'In ________, advertisements may take up space on the screen.',
    vi: 'Trong ________, quảng cáo có thể chiếm một phần không gian trên màn hình.',
    options: ['freeware', 'Freemium pricing', 'Subscription pricing', 'Traditional pricing'],
    answer: 0,
    explain: 'Freeware (phần mềm miễn phí) thường kèm quảng cáo hiển thị trên màn hình để duy trì doanh thu.'
  },

  // ================= UNIT 6 (25 câu nguyên văn từ Seft study 1 full.pdf tr. 34-37) =================
  {
    id: 'u6-mc-1',
    unit: 6,
    source: 'Unit 6 - Câu 1',
    q: 'What is the primary function of instant messaging in enterprise social media?',
    vi: 'Chức năng chính của nhắn tin tức thời trong mạng xã hội doanh nghiệp là gì?',
    options: ['Sending emails', 'Real-time text communication', 'Video calls', 'File storage'],
    answer: 1,
    explain: 'Instant messaging dùng để giao tiếp văn bản theo thời gian thực (real-time text communication).'
  },
  {
    id: 'u6-mc-2',
    unit: 6,
    source: 'Unit 6 - Câu 2',
    q: 'Which tool is used for discussions in enterprise environments?',
    vi: 'Công cụ nào được sử dụng cho các cuộc thảo luận trong môi trường doanh nghiệp?',
    options: ['Videophones', 'Accounting', 'Data compression', 'Forums'],
    answer: 3,
    explain: 'Forums (diễn đàn) là công cụ chuyên dùng để thảo luận, trao đổi chủ đề trong doanh nghiệp.'
  },
  {
    id: 'u6-mc-3',
    unit: 6,
    source: 'Unit 6 - Câu 3',
    q: 'Which feature converts spoken language into text?',
    vi: 'Tính năng nào chuyển đổi ngôn ngữ nói thành văn bản?',
    options: ['Text-to-speech', 'Document management', 'Speech-to-text', 'User interface'],
    answer: 2,
    explain: 'Speech-to-text = chuyển giọng nói (speech) thành văn bản (text).'
  },
  {
    id: 'u6-mc-4',
    unit: 6,
    source: 'Unit 6 - Câu 4',
    q: 'What is the purpose of text-to-speech technology?',
    vi: 'Mục đích của công nghệ chuyển văn bản thành giọng nói là gì?',
    options: ['Convert text to audio', 'Convert text to video', 'Convert audio to words', 'Instant messaging'],
    answer: 0,
    explain: 'Text-to-speech đọc văn bản thành âm thanh (convert text to audio).'
  },
  {
    id: 'u6-mc-5',
    unit: 6,
    source: 'Unit 6 - Câu 5',
    q: 'Which room is specifically designed for business meetings?',
    vi: 'Phòng nào được thiết kế riêng cho các cuộc họp doanh nghiệp?',
    options: ['Dedicated conference room', 'Control panels', 'User interface', 'Forums'],
    answer: 0,
    explain: 'Dedicated conference room (phòng họp chuyên dụng) được trang bị sẵn thiết bị cho họp hành.'
  },
  {
    id: 'u6-mc-6',
    unit: 6,
    source: 'Unit 6 - Câu 6',
    q: 'Which device is used for video calls in enterprise settings?',
    vi: 'Thiết bị nào được dùng cho các cuộc gọi video trong môi trường doanh nghiệp?',
    options: ['Shopping basket', 'Videophones', 'NFC', 'Delivery address'],
    answer: 1,
    explain: 'Videophones (điện thoại video) dùng cho cuộc gọi có hình.'
  },
  {
    id: 'u6-mc-7',
    unit: 6,
    source: 'Unit 6 - Câu 7',
    q: 'Which tool facilitates remote business meetings?',
    vi: 'Công cụ nào hỗ trợ tổ chức các cuộc họp kinh doanh từ xa?',
    options: ['E-commerce', 'Text-to-speech', 'Video conferencing', 'Accounting'],
    answer: 2,
    explain: 'Video conferencing (hội nghị truyền hình) giúp các thành viên ở xa họp trực tuyến.'
  },
  {
    id: 'u6-mc-8',
    unit: 6,
    source: 'Unit 6 - Câu 8',
    q: 'What is the function of data compression?',
    vi: 'Chức năng của nén dữ liệu là gì?',
    options: ['Increase file size', 'Convert text to speech', 'Reduce file size', 'Real-time communication'],
    answer: 2,
    explain: 'Data compression (nén dữ liệu) giúp giảm dung lượng tệp hoặc luồng truyền (reduce file size).'
  },
  {
    id: 'u6-mc-9',
    unit: 6,
    source: 'Unit 6 - Câu 9',
    q: 'Which platform is used for buying and selling products online?',
    vi: 'Nền tảng nào được dùng để mua và bán sản phẩm trực tuyến?',
    options: ['B2B', 'E-commerce', 'Forums', 'Enterprise social media'],
    answer: 1,
    explain: 'E-commerce (thương mại điện tử) là nền tảng mua bán hàng hóa/dịch vụ qua Internet.'
  },
  {
    id: 'u6-mc-10',
    unit: 6,
    source: 'Unit 6 - Câu 10',
    q: 'Which term refers to the design and layout that users interact with?',
    vi: 'Thuật ngữ nào chỉ thiết kế và bố cục mà người dùng tương tác trực tiếp?',
    options: ['User interface', 'Flexibility', 'E-commerce', 'MCU'],
    answer: 0,
    explain: 'User interface (giao diện người dùng) là phần trực quan để người dùng thao tác.'
  },
  {
    id: 'u6-mc-11',
    unit: 6,
    source: 'Unit 6 - Câu 11',
    q: "What does 'integrate' mean in the context of enterprise software?",
    vi: "Từ 'integrate' có nghĩa là gì trong ngữ cảnh phần mềm doanh nghiệp?",
    options: ['Separate systems', 'Combine systems', 'Delete data', 'Encrypt files'],
    answer: 1,
    explain: 'Integrate (tích hợp) nghĩa là kết hợp, kết nối các hệ thống lại với nhau (combine systems).'
  },
  {
    id: 'u6-mc-12',
    unit: 6,
    source: 'Unit 6 - Câu 12',
    q: 'Which of the following is a short form of a phrase or series of words?',
    vi: 'Thuật ngữ nào sau đây là dạng viết gọn của một cụm từ hoặc chuỗi từ?',
    options: ['Acronym', 'synonym', 'Encrypt files', 'Dedicated room'],
    answer: 0,
    explain: 'Acronym là từ viết tắt ghép từ các chữ cái đầu của một cụm từ (ví dụ: B2B, NFC, EDI).'
  },
  {
    id: 'u6-mc-13',
    unit: 6,
    source: 'Unit 6 - Câu 13',
    q: 'What is the function of a shopping basket in e-commerce?',
    vi: 'Chức năng của giỏ hàng (shopping basket) trong thương mại điện tử là gì?',
    options: ['Store payment info', 'Store items to purchase', 'Manage delivery', 'Manage accounts'],
    answer: 1,
    explain: 'Shopping basket lưu tạm các món hàng khách chọn để chuẩn bị mua (store items to purchase).'
  },
  {
    id: 'u6-mc-14',
    unit: 6,
    source: 'Unit 6 - Câu 14',
    q: 'Which term refers to a digital method of storing payment information?',
    vi: 'Thuật ngữ nào chỉ phương thức kỹ thuật số lưu trữ thông tin thanh toán?',
    options: ['E-wallet', 'B2C', 'Enterprise social media', 'NFC'],
    answer: 0,
    explain: 'E-wallet (ví điện tử) lưu thông tin thanh toán để giao dịch nhanh và an toàn.'
  },
  {
    id: 'u6-mc-15',
    unit: 6,
    source: 'Unit 6 - Câu 15',
    q: 'What does NFC stand for?',
    vi: 'NFC là viết tắt của cụm từ nào?',
    options: ['Near File Compression', 'Near Field Communication', 'Network File Compression', 'New Field Communication'],
    answer: 1,
    explain: 'NFC = Near Field Communication (giao tiếp tầm ngắn / trường gần).'
  },
  {
    id: 'u6-mc-16',
    unit: 6,
    source: 'Unit 6 - Câu 16',
    q: 'Which term refers to the ability to adapt to different situations?',
    vi: 'Thuật ngữ nào chỉ khả năng thích ứng với các tình huống khác nhau?',
    options: ['Flexibility', 'Videophones', 'Forums', 'Components'],
    answer: 0,
    explain: 'Flexibility = tính linh hoạt.'
  },
  {
    id: 'u6-mc-17',
    unit: 6,
    source: 'Unit 6 - Câu 17',
    q: 'Which device is used to control and manage hardware or software?',
    vi: 'Thiết bị/giao diện nào được dùng để điều khiển và quản lý phần cứng hoặc phần mềm?',
    options: ['Shopping basket', 'MCU', 'Control panels', 'Videophones'],
    answer: 2,
    explain: 'Control panels (bảng điều khiển) dùng để giám sát và quản lý thiết bị/cài đặt hệ thống.'
  },
  {
    id: 'u6-mc-18',
    unit: 6,
    source: 'Unit 6 - Câu 18',
    q: 'Which monitors offer superior image quality?',
    vi: 'Loại màn hình nào mang lại chất lượng hình ảnh vượt trội?',
    options: ['Low-definition monitors', 'High-definition monitors', 'Standard monitors', 'Enterprise monitors'],
    answer: 1,
    explain: 'High-definition monitors (màn hình độ nét cao/HD) cho hình ảnh rõ và sắc nét.'
  },
  {
    id: 'u6-mc-19',
    unit: 6,
    source: 'Unit 6 - Câu 19',
    q: 'Who are local participants?',
    vi: 'Người tham gia tại chỗ (local participants) là ai?',
    options: ['Users in the same physical location', 'Online shoppers', 'Remote users', 'Enterprise social media users'],
    answer: 0,
    explain: 'Local participants là những người cùng có mặt tại một địa điểm vật lý.'
  },
  {
    id: 'u6-mc-20',
    unit: 6,
    source: 'Unit 6 - Câu 20',
    q: 'Who are remote participants?',
    vi: 'Người tham gia từ xa (remote participants) là ai?',
    options: ['Users in the same room', 'Local users', 'Users from different locations', 'Video conferencing hosts'],
    answer: 2,
    explain: 'Remote participants là những người tham dự từ các địa điểm khác nhau.'
  },
  {
    id: 'u6-mc-21',
    unit: 6,
    source: 'Unit 6 - Câu 21',
    q: 'What is the role of an MCU in video conferencing?',
    vi: 'Vai trò của MCU trong hội nghị truyền hình là gì?',
    options: ['Manage and control the meeting', 'Store documents', 'Encrypt data', 'Manage accounting'],
    answer: 0,
    explain: 'MCU (Multipoint Control Unit) là bộ điều khiển đa điểm giúp quản lý và kết nối cuộc họp nhiều điểm cầu.'
  },
  {
    id: 'u6-mc-22',
    unit: 6,
    source: 'Unit 6 - Câu 22',
    q: 'Where is the delivery address used?',
    vi: 'Địa chỉ giao hàng (delivery address) được sử dụng trong lĩnh vực nào?',
    options: ['Text-to-speech', 'Forums', 'E-commerce', 'Accounting'],
    answer: 2,
    explain: 'Delivery address dùng khi đặt hàng trên các trang thương mại điện tử (E-commerce).'
  },
  {
    id: 'u6-mc-23',
    unit: 6,
    source: 'Unit 6 - Câu 23',
    q: 'Which department is responsible for financial records?',
    vi: 'Bộ phận nào chịu trách nhiệm về hồ sơ tài chính?',
    options: ['Document management', 'E-commerce', 'IT department', 'Accounting'],
    answer: 3,
    explain: 'Accounting (phòng kế toán) quản lý hồ sơ tài chính, hóa đơn.'
  },
  {
    id: 'u6-mc-24',
    unit: 6,
    source: 'Unit 6 - Câu 24',
    q: 'Which term refers to parts that make up a system?',
    vi: 'Thuật ngữ nào chỉ các bộ phận cấu thành nên một hệ thống?',
    options: ['Components', 'Acronym', 'MCU', 'Dedicated room'],
    answer: 0,
    explain: 'Components = các thành phần cấu tạo nên hệ thống.'
  },
  {
    id: 'u6-mc-25',
    unit: 6,
    source: 'Unit 6 - Câu 25',
    q: 'What does B2B stand for?',
    vi: 'B2B là viết tắt của cụm từ nào?',
    options: ['Business-to-consumer', 'Business-to-Business', 'Banking-to-business', 'Business-to-Banking'],
    answer: 1,
    explain: 'B2B = Business-to-Business (giao dịch thương mại giữa doanh nghiệp với doanh nghiệp).'
  }
];

const MATCHING_DATA = {
  4: {
    title: 'Unit 4: Administration - Part 3 Matching (Trang 24)',
    pairs: [
      { id: 'm4-1', term: 'System Administration', termVi: 'Quản trị hệ thống', letter: 'B', def: 'Management and maintenance of computer systems.', defVi: 'Quản lý và bảo trì các hệ thống máy tính.' },
      { id: 'm4-2', term: 'Database', termVi: 'Cơ sở dữ liệu', letter: 'C', def: 'An organized collection of data for easy access.', defVi: 'Tập hợp dữ liệu có tổ chức để dễ dàng truy cập.' },
      { id: 'm4-3', term: 'Spreadsheet', termVi: 'Bảng tính', letter: 'I', def: 'A digital document to organize data in rows and columns.', defVi: 'Tài liệu kỹ thuật số sắp xếp dữ liệu theo hàng và cột.' },
      { id: 'm4-4', term: 'Primary Key', termVi: 'Khóa chính', letter: 'D', def: 'A unique identifier for a record in a database.', defVi: 'Định danh duy nhất cho một bản ghi trong cơ sở dữ liệu.' },
      { id: 'm4-5', term: 'Touchpad', termVi: 'Bàn di chuột', letter: 'E', def: 'A touch-sensitive surface for controlling a cursor.', defVi: 'Bề mặt cảm ứng dùng để điều khiển con trỏ chuột.' },
      { id: 'm4-6', term: 'Multifunction Printer', termVi: 'Máy in đa chức năng', letter: 'J', def: 'A device that prints, scans, copies, and faxes.', defVi: 'Thiết bị có thể in, quét (scan), sao chép và gửi fax.' },
      { id: 'm4-7', term: 'Stylus', termVi: 'Bút cảm ứng', letter: 'H', def: 'A pen-like tool for input on touchscreens.', defVi: 'Công cụ dạng bút dùng để nhập liệu trên màn hình cảm ứng.' },
      { id: 'm4-8', term: 'NAS (Network Attached Storage)', termVi: 'Thiết bị lưu trữ gắn mạng', letter: 'F', def: 'A storage device connected to a network for file sharing.', defVi: 'Thiết bị lưu trữ kết nối mạng để chia sẻ tệp tin.' },
      { id: 'm4-9', term: 'Record', termVi: 'Bản ghi', letter: 'G', def: 'A single entry or row in a database table.', defVi: 'Một mục nhập đơn lẻ hoặc một hàng trong bảng cơ sở dữ liệu.' },
      { id: 'm4-10', term: 'Retrieve', termVi: 'Truy xuất / lấy lại', letter: 'A', def: 'The process of getting data from a database or storage.', defVi: 'Quá trình lấy dữ liệu từ cơ sở dữ liệu hoặc bộ nhớ.' }
    ]
  },
  5: {
    title: 'Unit 5: Choice - Part 3 Matching (Trang 31)',
    pairs: [
      { id: 'm5-1', term: 'Web hosting', termVi: 'Lưu trữ web', letter: 'F', def: 'A service that makes your website run on the internet.', defVi: 'Dịch vụ giúp trang web của bạn hoạt động trên Internet.' },
      { id: 'm5-2', term: 'Purchase', termVi: 'Mua', letter: 'C', def: 'To buy a product or service.', defVi: 'Mua một sản phẩm hoặc dịch vụ.' },
      { id: 'm5-3', term: 'License', termVi: 'Giấy phép', letter: 'D', def: 'permission that lets you use software or a service.', defVi: 'Sự cho phép giúp bạn sử dụng phần mềm hoặc dịch vụ.' },
      { id: 'm5-4', term: 'Bandwidth', termVi: 'Băng thông', letter: 'H', def: 'The amount of data that can be sent over the internet in a certain time.', defVi: 'Lượng dữ liệu có thể truyền qua Internet trong một khoảng thời gian.' },
      { id: 'm5-5', term: 'Set-up fee', termVi: 'Phí cài đặt', letter: 'A', def: 'The money you pay for installing the new software on your system.', defVi: 'Số tiền bạn trả để cài đặt phần mềm mới lên hệ thống.' },
      { id: 'm5-6', term: 'Quotation', termVi: 'Báo giá', letter: 'J', def: 'A document that tells you how much something will cost.', defVi: 'Tài liệu cho bạn biết chi phí của một thứ gì đó.' },
      { id: 'm5-7', term: 'CAD', termVi: 'Thiết kế có sự trợ giúp của máy tính', letter: 'B', def: 'a system that helps to design things using a computer.', defVi: 'Hệ thống hỗ trợ thiết kế bằng máy tính.' },
      { id: 'm5-8', term: 'Compatibility', termVi: 'Khả năng tương thích', letter: 'E', def: 'The ability of two things to work well together.', defVi: 'Khả năng hai thứ hoạt động tốt cùng nhau.' },
      { id: 'm5-9', term: 'TCO', termVi: 'Tổng chi phí sở hữu', letter: 'I', def: 'The total cost of having and using a product.', defVi: 'Tổng chi phí của việc sở hữu và sử dụng một sản phẩm.' },
      { id: 'm5-10', term: 'Maintenance cost', termVi: 'Chi phí bảo trì', letter: 'G', def: 'The cost to fix or take care of something.', defVi: 'Chi phí để sửa chữa hoặc chăm sóc, bảo dưỡng thiết bị/hệ thống.' }
    ]
  },
  6: {
    title: 'Unit 6: Interactions - Part 3 Matching (Trang 38)',
    pairs: [
      { id: 'm6-1', term: 'E-commerce', termVi: 'Thương mại điện tử', letter: 'G', def: 'Buying and selling goods or services online.', defVi: 'Mua và bán hàng hóa hoặc dịch vụ trực tuyến.' },
      { id: 'm6-2', term: 'User interface', termVi: 'Giao diện người dùng', letter: 'A', def: 'The visual part of a software where users interact with the system.', defVi: 'Phần hiển thị trực quan của phần mềm nơi người dùng tương tác với hệ thống.' },
      { id: 'm6-3', term: 'E-wallet/Digital wallet', termVi: 'Ví điện tử', letter: 'H', def: 'An electronic device or online service for making transactions securely.', defVi: 'Thiết bị điện tử hoặc dịch vụ trực tuyến giúp giao dịch an toàn.' },
      { id: 'm6-4', term: 'NFC (Near Field Communication)', termVi: 'Giao tiếp tầm ngắn', letter: 'I', def: 'A technology enabling short-range wireless communication between devices.', defVi: 'Công nghệ cho phép giao tiếp không dây tầm ngắn giữa các thiết bị.' },
      { id: 'm6-5', term: 'Enterprise social media', termVi: 'Mạng xã hội doanh nghiệp', letter: 'E', def: 'Platforms used by businesses for internal communication and collaboration.', defVi: 'Nền tảng doanh nghiệp dùng để giao tiếp và cộng tác nội bộ.' },
      { id: 'm6-6', term: 'Instant messaging', termVi: 'Nhắn tin tức thời', letter: 'D', def: 'Real-time text communication between two or more people over the internet.', defVi: 'Giao tiếp văn bản thời gian thực giữa hai hay nhiều người qua Internet.' },
      { id: 'm6-7', term: 'Dedicated room', termVi: 'Phòng chuyên dụng', letter: 'J', def: 'A space specifically designed for a particular purpose, like a conference room.', defVi: 'Không gian thiết kế riêng cho một mục đích cụ thể, như phòng họp.' },
      { id: 'm6-8', term: 'Control panels', termVi: 'Bảng điều khiển', letter: 'F', def: 'Interfaces used to monitor and manage system settings or devices.', defVi: 'Giao diện dùng để theo dõi và quản lý cài đặt hệ thống hoặc thiết bị.' },
      { id: 'm6-9', term: 'High-definition monitors', termVi: 'Màn hình độ phân giải cao', letter: 'C', def: 'Screens with high-resolution display for clearer and sharper images.', defVi: 'Màn hình độ phân giải cao cho hình ảnh rõ và sắc nét hơn.' },
      { id: 'm6-10', term: 'EDI (Electronic Data Interchange)', termVi: 'Trao đổi dữ liệu điện tử', letter: 'B', def: 'The electronic exchange of business information in a standardized format.', defVi: 'Trao đổi thông tin kinh doanh điện tử theo định dạng chuẩn hóa.' }
    ]
  }
};

const CLOZE_DATA = [
  {
    id: 'cloze-u4-main',
    unit: 4,
    badge: 'Trọng tâm Part 2 - Unit 4 (Trang 23-24)',
    title: 'Relational Model & Document Stores',
    wordBank: ['functions', 'structure', 'database', 'unique', 'ability', 'primary key', 'records', 'document', 'retrieve', 'order'],
    note: 'Lưu ý: Trong sách trang 23, từ "unique ability" và "retrieve order" bị in dính khoảng trắng ở khung từ, thực chất gồm 4 từ riêng lẻ: unique, ability, retrieve, order (tổng đúng 10 từ cho 10 chỗ trống).',
    paragraphs: [
      {
        en: 'This article introduces key [1] concepts, particularly within cloud computing. It explains that in the relational model, a database table includes a column known as a [2], which uniquely identifies each row. For example, in a table of employee [3], the employee_ID column can serve as the primary key, allowing the database to efficiently manage and [4] each record. The records can then be returned in any [5] or filtered as needed through a query.',
        vi: 'Bài viết này giới thiệu các khái niệm chính về cơ sở dữ liệu, đặc biệt là trong điện toán đám mây. Nó giải thích rằng trong mô hình quan hệ, một bảng cơ sở dữ liệu bao gồm một cột gọi là khóa chính, dùng để định danh duy nhất cho mỗi hàng. Ví dụ, trong bảng hồ sơ nhân viên, cột employee_ID có thể đóng vai trò là khóa chính, cho phép cơ sở dữ liệu quản lý và truy xuất hiệu quả từng bản ghi. Các bản ghi sau đó có thể được trả về theo bất kỳ thứ tự nào hoặc được lọc theo nhu cầu thông qua truy vấn.'
      },
      {
        en: 'The article also discusses document stores, a type of key-value database where each document has a [6] identifier (key) and contains metadata that provides [7]. Unlike key-value stores, where data is treated as opaque, [8] stores enable complex data structures and often include an API or query language for retrieving documents based on their metadata. The [9] to nest documents within other documents adds flexibility. Overall, the article offers foundational knowledge on database [10] and their applications.',
        vi: 'Bài viết cũng thảo luận về kho lưu trữ tài liệu (document stores), một loại cơ sở dữ liệu khóa-giá trị trong đó mỗi tài liệu có một mã định danh duy nhất (khóa) và chứa siêu dữ liệu cung cấp cấu trúc. Không giống như kho khóa-giá trị thông thường nơi dữ liệu được coi là không phân tích được bên trong, kho tài liệu cho phép cấu trúc dữ liệu phức tạp và thường tích hợp API hoặc ngôn ngữ truy vấn để lấy tài liệu dựa trên siêu dữ liệu. Khả năng lồng các tài liệu bên trong tài liệu khác giúp tăng tính linh hoạt. Nhìn chung, bài viết cung cấp kiến thức nền tảng về các chức năng của cơ sở dữ liệu và ứng dụng của chúng.'
      }
    ],
    answers: {
      1: 'database',
      2: 'primary key',
      3: 'records',
      4: 'retrieve',
      5: 'order',
      6: 'unique',
      7: 'structure',
      8: 'document',
      9: 'ability',
      10: 'functions'
    }
  },
  {
    id: 'cloze-u5-main',
    unit: 5,
    badge: 'Trọng tâm Part 2 - Unit 5 (Trang 30)',
    title: 'IT Costs in Business',
    wordBank: ['better', 'hackers', 'hardware', 'costs', 'monthly', 'resources', 'buying', 'firewalls', 'IT', 'programs'],
    paragraphs: [
      {
        en: 'Today, IT costs are a big part of what businesses spend. These costs include [1] and taking care of computers, software, and cloud services, as well as keeping data safe and paying IT staff. Investing in IT is important because it helps businesses work [2], make customers happy, and make good decisions based on data. But, keeping IT costs under control can be tough.',
        vi: 'Ngày nay, chi phí CNTT chiếm một phần lớn trong ngân sách chi tiêu của các doanh nghiệp. Những chi phí này bao gồm việc mua sắm và bảo trì máy tính, phần mềm, dịch vụ đám mây, cũng như bảo vệ dữ liệu an toàn và trả lương cho nhân viên CNTT. Đầu tư vào CNTT rất quan trọng vì nó giúp doanh nghiệp làm việc hiệu quả hơn, làm hài lòng khách hàng và đưa ra quyết định đúng đắn dựa trên dữ liệu. Tuy nhiên, việc kiểm soát chi phí CNTT có thể khá khó khăn.'
      },
      {
        en: "One of the main IT costs is buying and maintaining [3] (like computers and servers) and software (like [4] and apps). This isn't just about buying things once; it also means paying for updates, licenses, and replacements. Cloud computing has changed this by letting businesses pay [5] instead of buying everything upfront, but costs can go up and down depending on how much is used.",
        vi: 'Một trong những chi phí CNTT chính là mua và bảo trì phần cứng (như máy tính và máy chủ) cùng phần mềm (như các chương trình và ứng dụng). Điều này không chỉ là mua một lần; mà còn có nghĩa là trả tiền cho các bản cập nhật, giấy phép và thay thế. Điện toán đám mây đã thay đổi điều này bằng cách cho phép doanh nghiệp trả phí hàng tháng thay vì mua tất cả ngay từ đầu, nhưng chi phí có thể tăng giảm tùy theo mức độ sử dụng.'
      },
      {
        en: 'Keeping data and systems safe from [6] is another big cost. This includes buying security software, setting up protections like [7], and following safety rules. If a business gets hacked, it can lose a lot more money than it would spend on protecting itself, so security is very important.',
        vi: 'Giữ cho dữ liệu và hệ thống an toàn khỏi tin tặc là một khoản chi phí lớn khác. Việc này bao gồm mua phần mềm bảo mật, thiết lập các lớp bảo vệ như tường lửa và tuân thủ các quy tắc an toàn. Nếu doanh nghiệp bị tấn công mạng, họ có thể mất nhiều tiền hơn rất nhiều so với số tiền bỏ ra để tự bảo vệ, vì vậy bảo mật cực kỳ quan trọng.'
      },
      {
        en: 'Paying IT staff is also a big part of IT [8]. Businesses need skilled people to manage their IT, but these professionals often cost a lot.',
        vi: 'Trả lương cho nhân viên CNTT cũng là một phần lớn trong chi phí CNTT. Doanh nghiệp cần những người có chuyên môn để quản lý hệ thống CNTT, nhưng các chuyên gia này thường đòi hỏi mức chi phí cao.'
      },
      {
        en: 'To manage IT costs, businesses should try to use [9] wisely, make good deals with vendors, and use automation. Managing [10] costs well helps businesses stay competitive and flexible without spending too much.',
        vi: 'Để quản lý chi phí CNTT, doanh nghiệp nên cố gắng sử dụng tài nguyên một cách khôn ngoan, thương lượng hợp đồng tốt với nhà cung cấp và áp dụng tự động hóa. Quản lý tốt chi phí CNTT giúp doanh nghiệp duy trì khả năng cạnh tranh và tính linh hoạt mà không chi tiêu quá mức.'
      }
    ],
    answers: {
      1: 'buying',
      2: 'better',
      3: 'hardware',
      4: 'programs',
      5: 'monthly',
      6: 'hackers',
      7: 'firewalls',
      8: 'costs',
      9: 'resources',
      10: 'IT'
    }
  },
  {
    id: 'cloze-u4-bonus',
    unit: 4,
    badge: 'End-of-Course Revision - Passage 4 (Trang 61)',
    title: 'Introduction to Databases',
    wordBank: ['computer', 'search', 'information', 'columns', 'types', 'tables', 'connected', 'digital', 'manage', 'student records'],
    paragraphs: [
      {
        en: 'A database is a [1] filing system that helps us store, organize, and manage information. Imagine you have a big notebook where you keep all your important notes. A database does something similar, but it does it on a [2], making it much faster and easier to find what you need.',
        vi: 'Cơ sở dữ liệu là một hệ thống lưu trữ hồ sơ kỹ thuật số giúp chúng ta lưu trữ, sắp xếp và quản lý thông tin. Hãy tưởng tượng bạn có một cuốn sổ lớn ghi mọi ghi chú quan trọng. Cơ sở dữ liệu làm điều tương tự, nhưng thực hiện trên máy tính, giúp việc tìm kiếm thứ bạn cần nhanh hơn và dễ dàng hơn nhiều.'
      },
      {
        en: 'In a database, information is stored in [3]. Think of a table like a spreadsheet with rows and [4]. Each row in a table is called a "record," and each column is called a "field." For example, if you have a database of your friends, each friend\'s details (like name, phone number, and address) would be a record, and the name, phone number, and address would be the fields.',
        vi: 'Trong cơ sở dữ liệu, thông tin được lưu trong các bảng. Hãy hình dung một bảng giống như bảng tính với các hàng và cột. Mỗi hàng trong bảng được gọi là một "bản ghi" (record), và mỗi cột được gọi là một "trường" (field). Ví dụ, nếu bạn có cơ sở dữ liệu về bạn bè, thông tin chi tiết của mỗi người bạn (như tên, số điện thoại, địa chỉ) sẽ là một bản ghi, còn tên, số điện thoại và địa chỉ chính là các trường.'
      },
      {
        en: 'Databases are used everywhere. Companies use them to keep track of customers, products, and sales. Schools use them to store [5], grades, and schedules. Even social media platforms use databases to manage user profiles, posts, and messages.',
        vi: 'Cơ sở dữ liệu được sử dụng ở khắp mọi nơi. Các công ty dùng chúng để theo dõi khách hàng, sản phẩm và doanh số. Trường học dùng để lưu trữ hồ sơ học sinh, điểm số và thời khóa biểu. Ngay cả các nền tảng mạng xã hội cũng dùng cơ sở dữ liệu để quản lý hồ sơ người dùng, bài đăng và tin nhắn.'
      },
      {
        en: 'One of the most popular [6] of databases is called a "relational database." In this type, tables can be [7] to each other through shared information. For example, a table with customer orders can be linked to a table with customer details.',
        vi: 'Một trong những loại cơ sở dữ liệu phổ biến nhất được gọi là "cơ sở dữ liệu quan hệ". Ở loại này, các bảng có thể được kết nối với nhau thông qua thông tin dùng chung. Ví dụ, bảng đơn hàng của khách có thể liên kết với bảng thông tin chi tiết khách hàng.'
      },
      {
        en: 'Using a database makes it easy to [8] for specific information, update data, and generate reports. It also helps keep data safe and organized, so you don\'t lose important [9].',
        vi: 'Sử dụng cơ sở dữ liệu giúp dễ dàng tìm kiếm thông tin cụ thể, cập nhật dữ liệu và tạo báo cáo. Nó cũng giúp giữ dữ liệu an toàn và có tổ chức, nhờ đó bạn không bị mất thông tin quan trọng.'
      },
      {
        en: 'In summary, a database is a powerful tool that helps us [10] large amounts of information quickly and efficiently, making our lives easier.',
        vi: 'Tóm lại, cơ sở dữ liệu là một công cụ mạnh mẽ giúp chúng ta quản lý lượng lớn thông tin nhanh chóng và hiệu quả, giúp cuộc sống trở nên dễ dàng hơn.'
      }
    ],
    answers: {
      1: 'digital',
      2: 'computer',
      3: 'tables',
      4: 'columns',
      5: 'student records',
      6: 'types',
      7: 'connected',
      8: 'search',
      9: 'information',
      10: 'manage'
    }
  },
  {
    id: 'cloze-u6-bonus',
    unit: 6,
    badge: 'Unit 6 - Part 2 Text Completion (Trang 37)',
    title: 'Internet Shopping: The Inside Story',
    wordBank: ['item', 'cookies', 'credit card', 'customers', 'data', 'integrate', 'shopping basket', 'components', 'system', 'order'],
    paragraphs: [
      {
        en: "Dalya Rahman specialises in setting up e-commerce systems. Here, she tells 'New Careers' magazine about her job.",
        vi: "Dalya Rahman chuyên thiết lập các hệ thống thương mại điện tử. Tại đây, cô chia sẻ với tạp chí 'New Careers' về công việc của mình."
      },
      {
        en: "I work with B2B (business-to-business) e-commerce systems as well as B2C (business-to-consumer) systems and integrate all the [1]: the user interface, the shopping basket and the payment system. The user interface is the part that shoppers see on their screens. For this, I work closely with designers to make it look good; it's important that [2] enjoy using it.",
        vi: 'Tôi làm việc với các hệ thống thương mại điện tử B2B cũng như B2C và tích hợp tất cả các thành phần: giao diện người dùng, giỏ hàng và hệ thống thanh toán. Giao diện người dùng là phần mà người mua nhìn thấy trên màn hình. Đối với phần này, tôi hợp tác chặt chẽ với các nhà thiết kế để làm cho nó đẹp mắt; điều quan trọng là khách hàng phải thích sử dụng nó.'
      },
      {
        en: "When customers see a/an [3] that they want to buy, they put it in their [4]. To set this up, I usually integrate standard software packages with the company's website. This software uses small files that the browser puts on the user's computer, called [5], to track the items in the basket. This stage isn't too difficult - mostly I just match up the code with the client's website.",
        vi: 'Khi khách hàng thấy một món hàng muốn mua, họ sẽ bỏ nó vào giỏ hàng của mình. Để thiết lập tính năng này, tôi thường tích hợp các gói phần mềm tiêu chuẩn với trang web của công ty. Phần mềm này sử dụng các tệp nhỏ mà trình duyệt đặt trên máy tính của người dùng, gọi là cookie, để theo dõi các mặt hàng trong giỏ. Giai đoạn này không quá khó - chủ yếu tôi chỉ ghép mã với trang web của khách hàng.'
      },
      {
        en: "The next step is the payment processing [6]. This takes the customer's information - delivery address, [7] number, etc. It processes the payment and outputs the details so that the company can send out the [8]. This component is more complicated: I have to [9] it into several different systems, including the company's accounting system. Fortunately, there's a special data format, EDI, that is Electronic Data Interchange, which makes this easier. EDI is standard in e-commerce systems so that other kinds of software, such as accounting systems, can accept [10] from it.",
        vi: 'Bước tiếp theo là hệ thống xử lý thanh toán. Hệ thống này nhận thông tin khách hàng - địa chỉ giao hàng, số thẻ tín dụng, v.v. Nó xử lý thanh toán và xuất thông tin chi tiết để công ty có thể gửi đơn hàng đi. Thành phần này phức tạp hơn: tôi phải tích hợp nó vào nhiều hệ thống khác nhau, bao gồm cả hệ thống kế toán của công ty. May mắn thay, có một định dạng dữ liệu đặc biệt là EDI (Trao đổi dữ liệu điện tử) giúp việc này dễ dàng hơn. EDI là tiêu chuẩn trong hệ thống thương mại điện tử để các phần mềm khác, như phần mềm kế toán, có thể tiếp nhận dữ liệu từ đó.'
      },
      {
        en: 'My job is fun because every project is different and I use my technical skills as well; a great combination!',
        vi: 'Công việc của tôi rất thú vị vì mỗi dự án đều khác nhau và tôi cũng được sử dụng các kỹ năng kỹ thuật của mình; một sự kết hợp tuyệt vời!'
      }
    ],
    answers: {
      1: 'components',
      2: 'customers',
      3: 'item',
      4: 'shopping basket',
      5: 'cookies',
      6: 'system',
      7: 'credit card',
      8: 'order',
      9: 'integrate',
      10: 'data'
    }
  }
];

// Bài đọc luyện tập bám sát chủ đề Giáo trình English for Information Technology 2 (Unit 4, 5, 6)
const READ_ANSWER_DATA = [
  {
    id: 'ra-u4',
    unit: 4,
    topic: 'Unit 4: Administration (Spreadsheets, Databases & Systems Admin)',
    title: 'Inside Daily Database & Systems Administration',
    note: 'Bài đọc luyện tập bám sát chủ đề Unit 4 trong giáo trình (Database, Primary Key, DBMS, NAS, Daily Administration).',
    paragraphs: [
      {
        en: 'In modern IT departments, systems administrators and database assistants work closely to keep company operations running smoothly. Every morning, the administrator reviews system logs, checks whether overnight backups to the NAS (Network Attached Storage) device succeeded, and updates user permissions so that sensitive payroll files are accessible only to authorized HR staff.',
        vi: 'Trong các phòng CNTT hiện đại, quản trị viên hệ thống và trợ lý cơ sở dữ liệu phối hợp chặt chẽ để giữ cho hoạt động công ty diễn ra suôn sẻ. Mỗi buổi sáng, quản trị viên xem lại nhật ký hệ thống, kiểm tra xem các bản sao lưu qua đêm vào thiết bị NAS (Lưu trữ gắn mạng) có thành công hay không, và cập nhật quyền truy cập người dùng để các tệp bảng lương nhạy cảm chỉ nhân sự được ủy quyền mới có thể truy cập.'
      },
      {
        en: 'Unlike spreadsheets, which store values inside cells arranged in rows and columns for quick calculations using formulae and functions, a database management system (DBMS) organizes data into related tables. Each row in a table represents a single record, while each column holds a specific field such as Employee_ID or Department. To prevent duplicate entries and retrieve records reliably, every table requires a unique primary key. Staff typically enter new information through user-friendly forms and generate clean summaries for management using database reports.',
        vi: 'Không giống như bảng tính lưu trữ giá trị trong các ô xếp theo hàng và cột để tính toán nhanh bằng công thức và hàm, hệ thống quản lý cơ sở dữ liệu (DBMS) tổ chức dữ liệu thành các bảng có liên quan. Mỗi hàng trong bảng đại diện cho một bản ghi đơn lẻ, trong khi mỗi cột chứa một trường cụ thể như Employee_ID hoặc Department. Để ngăn các mục trùng lặp và truy xuất bản ghi đáng tin cậy, mỗi bảng cần có một khóa chính duy nhất. Nhân viên thường nhập thông tin mới thông qua các biểu mẫu thân thiện với người dùng và tạo các bản tóm tắt rõ ràng cho ban quản lý bằng báo cáo cơ sở dữ liệu.'
      }
    ],
    questions: [
      {
        id: 'ra-u4-q1',
        q: 'What three routine tasks does the systems administrator perform every morning?',
        qVi: 'Quản trị viên hệ thống thực hiện ba công việc thường ngày nào vào mỗi buổi sáng?',
        keywords: ['system logs', 'backups', 'NAS', 'permissions'],
        answerEn: 'The administrator reviews system logs, checks overnight backups on the NAS device, and updates user permissions.',
        answerVi: 'Quản trị viên xem lại nhật ký hệ thống, kiểm tra các bản sao lưu qua đêm trên thiết bị NAS và cập nhật quyền truy cập cho người dùng.'
      },
      {
        id: 'ra-u4-q2',
        q: 'How are spreadsheets different from a DBMS in terms of how they store and use data?',
        qVi: 'Bảng tính khác với DBMS như thế nào về cách lưu trữ và sử dụng dữ liệu?',
        keywords: ['cells', 'rows', 'columns', 'formulae', 'tables'],
        answerEn: 'Spreadsheets store values in cells (rows and columns) for quick calculations with formulae and functions, whereas a DBMS organizes data into related tables.',
        answerVi: 'Bảng tính lưu giá trị trong các ô (hàng và cột) để tính nhanh bằng công thức và hàm, còn DBMS tổ chức dữ liệu thành các bảng có liên quan với nhau.'
      },
      {
        id: 'ra-u4-q3',
        q: 'In a database table, what does each row represent and what does each column hold?',
        qVi: 'Trong bảng cơ sở dữ liệu, mỗi hàng đại diện cho cái gì và mỗi cột chứa cái gì?',
        keywords: ['row', 'record', 'column', 'field'],
        answerEn: 'Each row represents a single record, and each column holds a specific field.',
        answerVi: 'Mỗi hàng đại diện cho một bản ghi (record), và mỗi cột chứa một trường dữ liệu (field) cụ thể.'
      },
      {
        id: 'ra-u4-q4',
        q: 'Why does every database table require a unique primary key?',
        qVi: 'Tại sao mỗi bảng cơ sở dữ liệu đều cần một khóa chính duy nhất?',
        keywords: ['duplicate', 'retrieve', 'unique'],
        answerEn: 'To prevent duplicate entries and retrieve records reliably.',
        answerVi: 'Để ngăn ngừa việc trùng lặp dữ liệu và giúp truy xuất bản ghi một cách đáng tin cậy.'
      },
      {
        id: 'ra-u4-q5',
        q: 'Which two database objects are used for data input and creating summaries for management?',
        qVi: 'Hai đối tượng cơ sở dữ liệu nào được dùng để nhập liệu và tạo báo cáo tóm tắt cho ban quản lý?',
        keywords: ['forms', 'reports'],
        answerEn: 'Forms are used for entering new information (data input), and reports are used to generate summaries for management.',
        answerVi: 'Biểu mẫu (forms) được dùng để nhập thông tin mới, còn báo cáo (reports) dùng để tạo bản tóm tắt cho ban quản lý.'
      }
    ]
  },
  {
    id: 'ra-u5',
    unit: 5,
    topic: 'Unit 5: Choice (Web Hosting, TCO & Software Pricing Models)',
    title: 'Evaluating Web Hosting Plans and Software Pricing Models',
    note: 'Bài đọc luyện tập bám sát chủ đề Unit 5 trong giáo trình (Dedicated vs. Shared hosting, Uptime, TCO, các mô hình định giá phần mềm).',
    paragraphs: [
      {
        en: 'When a growing company launches a new online platform, its IT manager must compare hosting providers carefully. Shared hosting offers a low monthly fee and works well for small informational websites, while dedicated hosting provides exclusive server resources, higher bandwidth, and stronger security for high-traffic sites. Reliable providers also offer a 99.99% uptime guarantee, 24/7 technical support, and fast hardware replacement within 24 hours.',
        vi: 'Khi một công ty đang phát triển ra mắt nền tảng trực tuyến mới, trưởng phòng CNTT phải so sánh kỹ lưỡng các nhà cung cấp dịch vụ lưu trữ. Lưu trữ dùng chung (shared hosting) có phí hàng tháng thấp và phù hợp với các trang web thông tin nhỏ, trong khi lưu trữ riêng (dedicated hosting) cung cấp tài nguyên máy chủ độc quyền, băng thông cao hơn và bảo mật tốt hơn cho các trang có lưu lượng truy cập lớn. Các nhà cung cấp uy tín cũng cam kết thời gian hoạt động 99,99%, hỗ trợ kỹ thuật 24/7 và thay thế phần cứng nhanh trong vòng 24 giờ.'
      },
      {
        en: 'Choosing software requires looking beyond the initial cost to calculate the Total Cost of Ownership (TCO), which includes setup fees, training, and ongoing maintenance. Software vendors use several pricing models: traditional pricing charges a one-time license fee plus paid major upgrades; tiered pricing offers multiple levels with different feature sets; freemium pricing gives basic tools for free while charging for advanced features; subscription pricing charges a regular monthly fee with automatic cloud updates; and freeware is completely free but often displays advertisements on the screen.',
        vi: 'Lựa chọn phần mềm đòi hỏi phải nhìn xa hơn chi phí ban đầu để tính Tổng chi phí sở hữu (TCO), bao gồm phí cài đặt, đào tạo và bảo trì liên tục. Các nhà cung cấp phần mềm sử dụng nhiều mô hình định giá: định giá truyền thống thu phí giấy phép một lần cộng phí cho các bản nâng cấp lớn; định giá phân tầng cung cấp nhiều gói với bộ tính năng khác nhau; định giá freemium cho dùng miễn phí công cụ cơ bản và thu phí tính năng nâng cao; định giá thuê bao thu phí định kỳ hàng tháng kèm cập nhật đám mây tự động; và phần mềm miễn phí (freeware) hoàn toàn không mất tiền nhưng thường hiển thị quảng cáo trên màn hình.'
      }
    ],
    questions: [
      {
        id: 'ra-u5-q1',
        q: 'Which type of hosting is better for high-traffic sites, and what benefits does it offer?',
        qVi: 'Loại hình lưu trữ nào tốt hơn cho các trang web lưu lượng cao và nó mang lại lợi ích gì?',
        keywords: ['dedicated hosting', 'exclusive', 'bandwidth', 'security'],
        answerEn: 'Dedicated hosting is better because it provides exclusive server resources, higher bandwidth, and stronger security.',
        answerVi: 'Lưu trữ riêng (dedicated hosting) tốt hơn vì nó cung cấp tài nguyên máy chủ độc quyền, băng thông cao hơn và bảo mật mạnh hơn.'
      },
      {
        id: 'ra-u5-q2',
        q: 'What three service guarantees do reliable hosting providers offer?',
        qVi: 'Ba cam kết dịch vụ nào mà các nhà cung cấp lưu trữ uy tín thường đưa ra?',
        keywords: ['99.99%', 'uptime', '24/7', '24 hours', 'replacement'],
        answerEn: 'They offer a 99.99% uptime guarantee, 24/7 technical support, and hardware replacement within 24 hours.',
        answerVi: 'Họ cung cấp cam kết thời gian hoạt động 99,99%, hỗ trợ kỹ thuật 24/7 và thay thế phần cứng trong vòng 24 giờ.'
      },
      {
        id: 'ra-u5-q3',
        q: 'Besides the initial purchase price, what expenses are included in the Total Cost of Ownership (TCO)?',
        qVi: 'Ngoài giá mua ban đầu, Tổng chi phí sở hữu (TCO) còn bao gồm những chi phí nào?',
        keywords: ['setup fees', 'training', 'maintenance'],
        answerEn: 'TCO also includes setup fees, training, and ongoing maintenance costs.',
        answerVi: 'TCO còn bao gồm phí cài đặt, chi phí đào tạo và chi phí bảo trì liên tục.'
      },
      {
        id: 'ra-u5-q4',
        q: 'What is the main difference between freemium pricing and subscription pricing?',
        qVi: 'Sự khác biệt chính giữa mô hình định giá freemium và thuê bao (subscription) là gì?',
        keywords: ['freemium', 'basic', 'free', 'subscription', 'monthly'],
        answerEn: 'Freemium pricing provides basic tools for free and charges only for advanced features, while subscription pricing charges a regular monthly fee to use the software with automatic updates.',
        answerVi: 'Định giá freemium cho dùng công cụ cơ bản miễn phí và chỉ thu tiền tính năng nâng cao, còn định giá thuê bao thu phí hàng tháng định kỳ kèm cập nhật tự động.'
      },
      {
        id: 'ra-u5-q5',
        q: 'What is a common drawback of using freeware?',
        qVi: 'Nhược điểm phổ biến khi sử dụng phần mềm freeware là gì?',
        keywords: ['advertisements', 'screen'],
        answerEn: 'Advertisements often appear and take up space on the screen.',
        answerVi: 'Quảng cáo thường xuất hiện và chiếm không gian trên màn hình.'
      }
    ]
  },
  {
    id: 'ra-u6',
    unit: 6,
    topic: 'Unit 6: Interactions (E-commerce, EDI & Video Conferencing)',
    title: 'Connecting Teams and Customers: Video Conferencing & E-commerce',
    note: 'Bài đọc luyện tập bám sát chủ đề Unit 6 trong giáo trình (Video conferencing, MCU, B2B/B2C, Cookies, EDI).',
    paragraphs: [
      {
        en: 'To improve collaboration across distant offices, many enterprises set up dedicated conference rooms equipped with high-definition monitors, user-friendly control panels, and a Multipoint Control Unit (MCU). While local participants gather in the main room, remote participants join through video conferencing. Without an MCU, a call can only connect two locations, whereas an MCU allows multiple sites to interact smoothly at the same time using data compression to reduce bandwidth strain.',
        vi: 'Để cải thiện sự cộng tác giữa các văn phòng ở xa, nhiều doanh nghiệp thiết lập các phòng họp chuyên dụng được trang bị màn hình độ phân giải cao, bảng điều khiển dễ dùng và Bộ điều khiển đa điểm (MCU). Trong khi những người tham gia tại chỗ tập trung ở phòng chính, người tham gia từ xa kết nối qua hội nghị truyền hình. Nếu không có MCU, cuộc gọi chỉ có thể kết nối hai địa điểm, trong khi MCU cho phép nhiều điểm cầu tương tác mượt mà cùng lúc nhờ sử dụng nén dữ liệu để giảm tải băng thông.'
      },
      {
        en: 'Meanwhile, modern e-commerce platforms serve both B2B (business-to-business) and B2C (business-to-consumer) customers by integrating three core components: the user interface, the shopping basket, and the payment processing system. Browser cookies track items placed in the shopping basket before checkout. At checkout, customers submit their delivery address and pay via credit card or e-wallet, sometimes using NFC on mobile devices. To send order data automatically to accounting and shipping departments, systems rely on EDI (Electronic Data Interchange), a standardized format that connects different business software.',
        vi: 'Trong khi đó, các nền tảng thương mại điện tử hiện đại phục vụ cả khách hàng B2B (doanh nghiệp với doanh nghiệp) và B2C (doanh nghiệp với người tiêu dùng) bằng cách tích hợp ba thành phần cốt lõi: giao diện người dùng, giỏ hàng và hệ thống xử lý thanh toán. Tệp cookie của trình duyệt theo dõi các mặt hàng được bỏ vào giỏ trước khi thanh toán. Khi thanh toán, khách hàng nhập địa chỉ giao hàng và trả qua thẻ tín dụng hoặc ví điện tử, đôi khi sử dụng NFC trên thiết bị di động. Để tự động gửi dữ liệu đơn hàng tới bộ phận kế toán và giao vận, hệ thống dựa vào EDI (Trao đổi dữ liệu điện tử), một định dạng chuẩn hóa giúp kết nối các phần mềm doanh nghiệp khác nhau.'
      }
    ],
    questions: [
      {
        id: 'ra-u6-q1',
        q: 'What equipment is typically installed in a dedicated conference room?',
        qVi: 'Những thiết bị nào thường được lắp đặt trong một phòng họp chuyên dụng?',
        keywords: ['high-definition monitors', 'control panels', 'MCU'],
        answerEn: 'High-definition monitors, user-friendly control panels, and a Multipoint Control Unit (MCU).',
        answerVi: 'Màn hình độ phân giải cao, bảng điều khiển dễ sử dụng và bộ điều khiển đa điểm (MCU).'
      },
      {
        id: 'ra-u6-q2',
        q: 'What happens if a company runs a video conference without an MCU?',
        qVi: 'Điều gì xảy ra nếu công ty tổ chức hội nghị truyền hình mà không có thiết bị MCU?',
        keywords: ['two locations'],
        answerEn: 'Without an MCU, the video conference can only connect two locations.',
        answerVi: 'Nếu không có MCU, hội nghị truyền hình chỉ có thể kết nối hai địa điểm.'
      },
      {
        id: 'ra-u6-q3',
        q: 'What are the three core components of an e-commerce platform?',
        qVi: 'Ba thành phần cốt lõi của một nền tảng thương mại điện tử là gì?',
        keywords: ['user interface', 'shopping basket', 'payment processing'],
        answerEn: 'The user interface, the shopping basket, and the payment processing system.',
        answerVi: 'Giao diện người dùng, giỏ hàng và hệ thống xử lý thanh toán.'
      },
      {
        id: 'ra-u6-q4',
        q: 'How does the website track items placed in a customer’s shopping basket?',
        qVi: 'Trang web theo dõi các mặt hàng khách hàng đã bỏ vào giỏ bằng cách nào?',
        keywords: ['cookies', 'browser'],
        answerEn: 'It uses small browser files called cookies to track the items in the shopping basket.',
        answerVi: 'Trang web sử dụng các tệp nhỏ trên trình duyệt gọi là cookie để theo dõi các món hàng trong giỏ.'
      },
      {
        id: 'ra-u6-q5',
        q: 'Why is EDI important for e-commerce and accounting software?',
        qVi: 'Tại sao EDI lại quan trọng đối với phần mềm thương mại điện tử và kế toán?',
        keywords: ['standardized format', 'accounting', 'connects', 'order data'],
        answerEn: 'EDI provides a standardized data format so e-commerce systems can automatically send order data to accounting and shipping software.',
        answerVi: 'EDI cung cấp định dạng dữ liệu chuẩn hóa để hệ thống thương mại điện tử tự động truyền dữ liệu đơn hàng sang phần mềm kế toán và giao hàng.'
      }
    ]
  }
];

// Toàn bộ 40 câu Translation nguyên văn từ Seft study 1 full.pdf (Unit 3, 4, 5, 6)
const TRANSLATION_DATA = [
  // ================= UNIT 3 (Trang 20-22) =================
  {
    id: 'tr-u3-ev1',
    unit: 3,
    dir: 'en-vi',
    source: 'Unit 3 - Anh → Việt (Câu 1)',
    prompt: 'Internet browsing is the activity of searching for and viewing information on the internet using a web browser. A web browser is a software application like Google Chrome, Firefox, or Safari that allows you to access websites, watch videos, read articles, and much more.',
    hints: ['Internet browsing: duyệt web', 'web browser: trình duyệt web', 'software application: ứng dụng phần mềm'],
    answer: 'Duyệt web là hoạt động tìm kiếm và xem thông tin trên Internet bằng trình duyệt web. Trình duyệt web là một ứng dụng phần mềm như Google Chrome, Firefox hoặc Safari cho phép bạn truy cập các trang web, xem video, đọc bài báo và nhiều hoạt động khác.'
  },
  {
    id: 'tr-u3-ev2',
    unit: 3,
    dir: 'en-vi',
    source: 'Unit 3 - Anh → Việt (Câu 2)',
    prompt: 'When you type a website address into the browser, it connects to the internet and takes you to that site. You can then click on links, enter search terms, and move from one webpage to another. This process is called "browsing" or "surfing" the internet.',
    hints: ['website address: địa chỉ trang web', 'search terms: từ khóa tìm kiếm', 'surfing the internet: lướt mạng'],
    answer: 'Khi bạn nhập địa chỉ trang web vào trình duyệt, nó sẽ kết nối với Internet và đưa bạn đến trang đó. Sau đó bạn có thể nhấp vào các liên kết, nhập từ khóa tìm kiếm và di chuyển từ trang web này sang trang web khác. Quá trình này được gọi là "duyệt web" hay "lướt mạng".'
  },
  {
    id: 'tr-u3-ev3',
    unit: 3,
    dir: 'en-vi',
    source: 'Unit 3 - Anh → Việt (Câu 3)',
    prompt: "Internet browsing makes it easy to find information on almost any topic. You can read news, shop online, connect with friends on social media, or learn new skills. However, it's important to browse safely. Not all websites are trustworthy, and some might contain harmful content. Using secure websites and being cautious about what you click on helps keep your browsing safe.",
    hints: ['trustworthy: đáng tin cậy', 'harmful content: nội dung độc hại', 'cautious: cẩn trọng'],
    answer: 'Việc duyệt web giúp dễ dàng tìm kiếm thông tin về hầu hết mọi chủ đề. Bạn có thể đọc tin tức, mua sắm trực tuyến, kết nối với bạn bè trên mạng xã hội hoặc học các kỹ năng mới. Tuy nhiên, điều quan trọng là phải duyệt web an toàn. Không phải tất cả các trang web đều đáng tin cậy và một số trang có thể chứa nội dung độc hại. Sử dụng các trang web bảo mật và thận trọng với những gì bạn nhấp vào sẽ giúp việc duyệt web của bạn an toàn.'
  },
  {
    id: 'tr-u3-ev4',
    unit: 3,
    dir: 'en-vi',
    source: 'Unit 3 - Anh → Việt (Câu 4)',
    prompt: 'A network is a group of two or more devices, like computers, phones, or servers, that are connected to share information and resources. These devices communicate with each other through cables (wired networks) or without cables (wireless networks).',
    hints: ['network: mạng', 'wired networks: mạng có dây', 'wireless networks: mạng không dây'],
    answer: 'Mạng là một nhóm gồm hai hoặc nhiều thiết bị, như máy tính, điện thoại hoặc máy chủ, được kết nối với nhau để chia sẻ thông tin và tài nguyên. Các thiết bị này giao tiếp với nhau thông qua dây cáp (mạng có dây) hoặc không dùng dây cáp (mạng không dây).'
  },
  {
    id: 'tr-u3-ev5',
    unit: 3,
    dir: 'en-vi',
    source: 'Unit 3 - Anh → Việt (Câu 5)',
    prompt: 'There are different types of networks. For example, a Local Area Network (LAN) connects devices within a small area, like a home, school, or office. A Wide Area Network (WAN) covers a larger area, even connecting devices across cities or countries. The internet is the largest WAN, connecting millions of devices around the world.',
    hints: ['Local Area Network (LAN): mạng cục bộ', 'Wide Area Network (WAN): mạng diện rộng', 'cover a larger area: bao phủ khu vực rộng lớn hơn'],
    answer: 'Có nhiều loại mạng khác nhau. Ví dụ, Mạng cục bộ (LAN) kết nối các thiết bị trong một khu vực nhỏ như gia đình, trường học hoặc văn phòng. Mạng diện rộng (WAN) bao phủ một khu vực lớn hơn, thậm chí kết nối các thiết bị qua nhiều thành phố hoặc quốc gia. Internet là mạng WAN lớn nhất, kết nối hàng triệu thiết bị trên khắp thế giới.'
  },
  {
    id: 'tr-u3-ve1',
    unit: 3,
    dir: 'vi-en',
    source: 'Unit 3 - Việt → Anh (Câu 1)',
    prompt: 'Các thiết bị của chúng tôi có camera và GPS, vì vậy cảnh sát có thể chụp được ảnh của những ô tô đỗ sai quy định.',
    hints: ['devices: thiết bị', 'illegally parked cars: ô tô đỗ sai quy định', 'take photos/pictures of: chụp ảnh'],
    answer: 'Our devices have a camera and GPS, so the police can take photos of illegally parked cars.'
  },
  {
    id: 'tr-u3-ve2',
    unit: 3,
    dir: 'vi-en',
    source: 'Unit 3 - Việt → Anh (Câu 2)',
    prompt: 'Công nghệ nhận dạng ký tự quang học có thể đọc được số đăng ký của xe ô tô và truyền tới cơ sở dữ liệu trung tâm.',
    hints: ['OCR (Optical Character Recognition): nhận dạng ký tự quang học', 'registration number: số đăng ký / biển số', 'central database: cơ sở dữ liệu trung tâm'],
    answer: 'Optical Character Recognition (OCR) technology can read a car’s registration number and transmit it to a central database.'
  },
  {
    id: 'tr-u3-ve3',
    unit: 3,
    dir: 'vi-en',
    source: 'Unit 3 - Việt → Anh (Câu 3)',
    prompt: 'Nếu bước này thành công, tiếp theo chúng ta sẽ tìm hiểu về giá cả và đặc điểm của các hệ thống phù hợp.',
    hints: ['successful: thành công', 'find out about: tìm hiểu về', 'prices and features: giá cả và đặc điểm', 'suitable systems: các hệ thống phù hợp'],
    answer: 'If this step is successful, next we will find out about the prices and features of suitable systems.'
  },
  {
    id: 'tr-u3-ve4',
    unit: 3,
    dir: 'vi-en',
    source: 'Unit 3 - Việt → Anh (Câu 4)',
    prompt: 'Đầu tiên, chúng tôi nói chuyện với khách hàng để biết được người dùng là những ai, sau đó, chúng tôi phỏng vấn nhiều người dùng nhất có thể.',
    hints: ['clients / customers: khách hàng', 'find out who the users are: biết được người dùng là ai', 'interview as many users as possible: phỏng vấn nhiều người dùng nhất có thể'],
    answer: 'First, we talk to the clients to find out who the users are; then, we interview as many users as possible.'
  },
  {
    id: 'tr-u3-ve5',
    unit: 3,
    dir: 'vi-en',
    source: 'Unit 3 - Việt → Anh (Câu 5)',
    prompt: 'Nếu chúng ta không có kết nối Internet tốc độ cao thì dữ liệu truyền đi sẽ không đủ nhanh.',
    hints: ['high-speed Internet connection: kết nối Internet tốc độ cao', 'transferred / transmitted data: dữ liệu truyền đi', 'fast enough: đủ nhanh'],
    answer: "If we don't have a high-speed Internet connection, the data won't be transferred fast enough."
  },

  // ================= UNIT 4 (Trang 24-26) =================
  {
    id: 'tr-u4-ev1',
    unit: 4,
    dir: 'en-vi',
    source: 'Unit 4 - Anh → Việt (Câu 1)',
    prompt: 'Databases consist of objects like tables. Tables are like spreadsheets, with rows representing records. Records hold information about items, and fields within records provide specific details.',
    hints: ['consist of: bao gồm', 'rows representing records: các hàng đại diện cho bản ghi', 'fields: các trường dữ liệu'],
    answer: 'Cơ sở dữ liệu bao gồm các đối tượng như bảng. Các bảng giống như bảng tính, với các hàng đại diện cho bản ghi. Bản ghi lưu giữ thông tin về các mục, và các trường bên trong bản ghi cung cấp những thông tin chi tiết cụ thể.'
  },
  {
    id: 'tr-u4-ev2',
    unit: 4,
    dir: 'en-vi',
    source: 'Unit 4 - Anh → Việt (Câu 2)',
    prompt: 'A database requires a unique field called the primary key to identify each record. This field cannot have duplicate values. Other database objects include forms for data input and reports for data presentation.',
    hints: ['unique field: trường duy nhất', 'duplicate values: giá trị trùng lặp', 'data input / presentation: nhập liệu / trình bày dữ liệu'],
    answer: 'Một cơ sở dữ liệu yêu cầu một trường duy nhất gọi là khóa chính để định danh từng bản ghi. Trường này không thể có các giá trị trùng lặp. Các đối tượng cơ sở dữ liệu khác bao gồm biểu mẫu để nhập dữ liệu và báo cáo để trình bày dữ liệu.'
  },
  {
    id: 'tr-u4-ev3',
    unit: 4,
    dir: 'en-vi',
    source: 'Unit 4 - Anh → Việt (Câu 3)',
    prompt: 'To get data from a database, you can retrieve a single record or query the database to combine data from multiple tables and perform calculations.',
    hints: ['retrieve a single record: lấy lại một bản ghi đơn lẻ', 'query the database: truy vấn CSDL', 'perform calculations: thực hiện phép tính'],
    answer: 'Để lấy dữ liệu từ cơ sở dữ liệu, bạn có thể truy xuất một bản ghi đơn lẻ hoặc truy vấn cơ sở dữ liệu để kết hợp dữ liệu từ nhiều bảng và thực hiện các phép tính.'
  },
  {
    id: 'tr-u4-ev4',
    unit: 4,
    dir: 'en-vi',
    source: 'Unit 4 - Anh → Việt (Câu 4)',
    prompt: 'The primary key is essential for database design, ensuring unique record identification in an administration system.',
    hints: ['essential: thiết yếu', 'unique record identification: định danh bản ghi duy nhất', 'administration system: hệ thống quản trị'],
    answer: 'Khóa chính rất thiết yếu cho việc thiết kế cơ sở dữ liệu, đảm bảo việc định danh bản ghi là duy nhất trong một hệ thống quản trị.'
  },
  {
    id: 'tr-u4-ev5',
    unit: 4,
    dir: 'en-vi',
    source: 'Unit 4 - Anh → Việt (Câu 5)',
    prompt: 'Updating software across organizations and writing custom software for sale to other companies are critical tasks that streamline operations and enhance database efficiency in competitive environments.',
    hints: ['custom software: phần mềm tùy chỉnh', 'streamline operations: tối ưu/tinh gọn hoạt động', 'competitive environments: môi trường cạnh tranh'],
    answer: 'Việc cập nhật phần mềm trên toàn tổ chức và viết phần mềm tùy chỉnh để bán cho các công ty khác là những nhiệm vụ quan trọng giúp tinh gọn quy trình vận hành và nâng cao hiệu quả cơ sở dữ liệu trong môi trường cạnh tranh.'
  },
  {
    id: 'tr-u4-ve1',
    unit: 4,
    dir: 'vi-en',
    source: 'Unit 4 - Việt → Anh (Câu 1)',
    prompt: 'Cơ sở dữ liệu lưu trữ dữ liệu hỗ trợ nhiều ứng dụng trực tuyến khác nhau, chẳng hạn như bình luận về video, điểm số trò chơi và mục giỏ hàng.',
    hints: ['support: hỗ trợ', 'online applications: ứng dụng trực tuyến', 'video comments / game scores / shopping basket items'],
    answer: 'Databases store data that supports many different online applications, such as video comments, game scores, and shopping basket items.'
  },
  {
    id: 'tr-u4-ve2',
    unit: 4,
    dir: 'vi-en',
    source: 'Unit 4 - Việt → Anh (Câu 2)',
    prompt: 'Hệ thống quản lý cơ sở dữ liệu (DBMS) là một chương trình máy tính cho phép bạn tương tác với cơ sở dữ liệu của mình. Nó thường được cài đặt trên máy chủ riêng ảo và được truy cập từ xa.',
    hints: ['interact with: tương tác với', 'virtual private server (VPS): máy chủ riêng ảo', 'accessed remotely: được truy cập từ xa'],
    answer: 'A database management system (DBMS) is a computer program that allows you to interact with your database. It is usually installed on a virtual private server and accessed remotely.'
  },
  {
    id: 'tr-u4-ve3',
    unit: 4,
    dir: 'vi-en',
    source: 'Unit 4 - Việt → Anh (Câu 3)',
    prompt: 'Bảng tính là công cụ để sắp xếp, phân tích và trực quan hóa dữ liệu bằng cách sử dụng các hàng và cột. Nó có thể được sử dụng để tính toán, sắp xếp, tìm kiếm và tạo biểu đồ.',
    hints: ['organize, analyze, and visualize data', 'rows and columns', 'calculate, sort, search, and create charts'],
    answer: 'A spreadsheet is a tool for organizing, analyzing, and visualizing data using rows and columns. It can be used to calculate, sort, search, and create charts.'
  },
  {
    id: 'tr-u4-ve4',
    unit: 4,
    dir: 'vi-en',
    source: 'Unit 4 - Việt → Anh (Câu 4)',
    prompt: 'Hệ thống quản trị là một tập hợp các công cụ và quy trình giúp quản lý và tổ chức các bộ phận khác nhau của một tổ chức.',
    hints: ['administration system', 'a set of tools and processes', 'different departments of an organization'],
    answer: 'An administration system is a set of tools and processes that helps manage and organize different parts of an organization.'
  },
  {
    id: 'tr-u4-ve5',
    unit: 4,
    dir: 'vi-en',
    source: 'Unit 4 - Việt → Anh (Câu 5)',
    prompt: 'Cơ sở dữ liệu thu thập thông tin từ các bảng bên ngoài, thay vì lưu trữ dữ liệu trong các ô riêng lẻ.',
    hints: ['collect / gather information from external tables', 'instead of: thay vì', 'individual cells: các ô riêng lẻ'],
    answer: 'A database gathers information from external tables, instead of storing data in individual cells.'
  },

  // ================= UNIT 5 (Trang 31-33) =================
  {
    id: 'tr-u5-ev1',
    unit: 5,
    dir: 'en-vi',
    source: 'Unit 5 - Anh → Việt (Câu 1)',
    prompt: "We have three different plans for you to choose. If our standard plans aren't suitable to your need, please send us your specifications.",
    hints: ['plans: các gói dịch vụ', 'suitable to your need: phù hợp với nhu cầu của bạn', 'specifications: thông số/yêu cầu kỹ thuật'],
    answer: 'Chúng tôi có ba gói dịch vụ khác nhau để bạn lựa chọn. Nếu các gói tiêu chuẩn của chúng tôi không phù hợp với nhu cầu của bạn, vui lòng gửi cho chúng tôi các yêu cầu kỹ thuật của bạn.'
  },
  {
    id: 'tr-u5-ev2',
    unit: 5,
    dir: 'en-vi',
    source: 'Unit 5 - Anh → Việt (Câu 2)',
    prompt: 'We will replace hardware within 24 hours of any problem and we also guarantee 99.99% uptime and provide 24-7 support.',
    hints: ['replace hardware: thay thế phần cứng', 'guarantee 99.99% uptime: đảm bảo thời gian hoạt động 99,99%', '24-7 support: hỗ trợ 24/7'],
    answer: 'Chúng tôi sẽ thay thế phần cứng trong vòng 24 giờ kể từ khi có bất kỳ sự cố nào, đồng thời đảm bảo thời gian hoạt động đạt 99,99% và cung cấp dịch vụ hỗ trợ 24/7.'
  },
  {
    id: 'tr-u5-ev3',
    unit: 5,
    dir: 'en-vi',
    source: 'Unit 5 - Anh → Việt (Câu 3)',
    prompt: "Under all plans, you will be able to host an unlimited number of websites and databases. You can't try out for one or two months because all our plans are for a minimum of six months.",
    hints: ['unlimited number of: không giới hạn số lượng', 'try out: dùng thử', 'a minimum of six months: tối thiểu sáu tháng'],
    answer: 'Ở tất cả các gói, bạn sẽ có thể lưu trữ không giới hạn số lượng trang web và cơ sở dữ liệu. Bạn không thể dùng thử trong một hoặc hai tháng vì tất cả các gói của chúng tôi đều có thời hạn tối thiểu là sáu tháng.'
  },
  {
    id: 'tr-u5-ev4',
    unit: 5,
    dir: 'en-vi',
    source: 'Unit 5 - Anh → Việt (Câu 4)',
    prompt: 'In this pricing model, the buyer pays a regular fee, usually monthly, to use the software. This includes all updates, which are pushed out to the users. The advantage is that the software company can easily bring out updates frequently.',
    hints: ['pricing model: mô hình định giá', 'regular fee: phí định kỳ', 'pushed out to users: được đẩy/gửi tới người dùng'],
    answer: 'Trong mô hình định giá này, người mua trả một khoản phí định kỳ, thường là hàng tháng, để sử dụng phần mềm. Khoản phí này bao gồm tất cả các bản cập nhật được phát hành trực tiếp tới người dùng. Ưu điểm là công ty phần mềm có thể dễ dàng tung ra các bản cập nhật thường xuyên.'
  },
  {
    id: 'tr-u5-ev5',
    unit: 5,
    dir: 'en-vi',
    source: 'Unit 5 - Anh → Việt (Câu 5)',
    prompt: 'CAD (Computer Aided Design) software is used in many different industries, including engineering, architecture and filmmaking, to replace traditional hand-drawn drawings.',
    hints: ['engineering: kỹ thuật', 'architecture: kiến trúc', 'hand-drawn drawings: bản vẽ tay'],
    answer: 'Phần mềm CAD (Thiết kế có sự hỗ trợ của máy tính) được sử dụng trong nhiều ngành công nghiệp khác nhau, bao gồm kỹ thuật, kiến trúc và làm phim, để thay thế các bản vẽ tay truyền thống.'
  },
  {
    id: 'tr-u5-ve1',
    unit: 5,
    dir: 'vi-en',
    source: 'Unit 5 - Việt → Anh (Câu 1)',
    prompt: 'Khi mua sắm các món đồ liên quan đến công nghệ thông tin, tôi thường dành nhiều thời gian để so sánh các sản phẩm, các nhà cung cấp trước khi đặt hàng.',
    hints: ['IT-related items', 'spend a lot of time comparing', 'vendors / suppliers', 'place an order'],
    answer: 'When shopping for IT-related items, I usually spend a lot of time comparing products and vendors before placing an order.'
  },
  {
    id: 'tr-u5-ve2',
    unit: 5,
    dir: 'vi-en',
    source: 'Unit 5 - Việt → Anh (Câu 2)',
    prompt: 'Tuần trước tôi mua một chiếc máy tính xách tay mới. Giá ban đầu là 15 triệu đồng. Tôi trả 1,200 ngàn đồng cho bộ phần mềm văn phòng của MS. Tôi cũng chi 300 ngàn đồng cho con chuột. Vậy tổng chi phí là 16,500 ngàn đồng.',
    hints: ['initial cost / price: giá ban đầu', 'MS office suite: bộ phần mềm văn phòng của MS', 'total cost: tổng chi phí'],
    answer: 'Last week I bought a new laptop. The initial price was 15 million VND. I paid 1,200 thousand VND for the MS office software suite. I also spent 300 thousand VND on a mouse. So the total cost is 16,500 thousand VND.'
  },
  {
    id: 'tr-u5-ve3',
    unit: 5,
    dir: 'vi-en',
    source: 'Unit 5 - Việt → Anh (Câu 3)',
    prompt: 'Khả năng tương thích với các định dạng tệp của các phần mềm khác là rất quan trọng khi xem xét mua một phần mềm.',
    hints: ['compatibility with file formats', 'when considering purchasing/buying software'],
    answer: 'Compatibility with the file formats of other software is very important when considering buying a software program.'
  },
  {
    id: 'tr-u5-ve4',
    unit: 5,
    dir: 'vi-en',
    source: 'Unit 5 - Việt → Anh (Câu 4)',
    prompt: 'Bạn nên sử dụng phần mềm nguồn mở. Điều tốt nhất là nó miễn phí. Sự tương thích các tệp tin cũng rất tốt.',
    hints: ['open-source software', 'the best thing is that it is free', 'file compatibility'],
    answer: 'You should use open-source software. The best thing is that it is free. File compatibility is also very good.'
  },
  {
    id: 'tr-u5-ve5',
    unit: 5,
    dir: 'vi-en',
    source: 'Unit 5 - Việt → Anh (Câu 5)',
    prompt: 'Bạn không phải trả phí cho phần mềm và phí cài đặt. Tuy nhiên, hầu hết mọi người đều khuyên người dùng mới nên mua gói hỗ trợ cài đặt với giá 65 USD.',
    hints: ['pay for software and set-up fee', 'recommend that new users buy', 'installation support package'],
    answer: "You don't have to pay for the software and the set-up fee. However, most people recommend that new users buy an installation support package for 65 USD."
  },

  // ================= UNIT 6 (Trang 38-40) =================
  {
    id: 'tr-u6-ev1',
    unit: 6,
    dir: 'en-vi',
    source: 'Unit 6 - Anh → Việt (Câu 1)',
    prompt: "To enhance the user journey, we'll integrate a recommendation engine directly into the shopping basket, which will suggest complementary products based on past purchases.",
    hints: ['enhance the user journey: nâng cao trải nghiệm người dùng', 'recommendation engine: công cụ gợi ý', 'complementary products: sản phẩm bổ trợ/đi kèm'],
    answer: 'Để nâng cao hành trình trải nghiệm của người dùng, chúng tôi sẽ tích hợp một công cụ gợi ý trực tiếp vào giỏ hàng, công cụ này sẽ đề xuất các sản phẩm bổ trợ dựa trên những lần mua hàng trước đây.'
  },
  {
    id: 'tr-u6-ev2',
    unit: 6,
    dir: 'en-vi',
    source: 'Unit 6 - Anh → Việt (Câu 2)',
    prompt: 'By applying data compression techniques, the shopping basket can handle more products without slowing down the page, ensuring a smoother checkout process even during peak times.',
    hints: ['data compression techniques: kỹ thuật nén dữ liệu', 'checkout process: quy trình thanh toán', 'peak times: giờ cao điểm'],
    answer: 'Bằng cách áp dụng các kỹ thuật nén dữ liệu, giỏ hàng có thể xử lý nhiều sản phẩm hơn mà không làm chậm trang web, đảm bảo quy trình thanh toán mượt mà hơn ngay cả trong thời gian cao điểm.'
  },
  {
    id: 'tr-u6-ev3',
    unit: 6,
    dir: 'en-vi',
    source: 'Unit 6 - Anh → Việt (Câu 3)',
    prompt: 'The success of an e-commerce website often hinges on a user-friendly user interface that keeps customers engaged.',
    hints: ['hinges on: phụ thuộc vào', 'user-friendly user interface: giao diện người dùng thân thiện', 'keeps customers engaged: giữ chân/thu hút khách hàng'],
    answer: 'Sự thành công của một trang web thương mại điện tử thường phụ thuộc vào giao diện người dùng thân thiện giúp giữ chân khách hàng tương tác.'
  },
  {
    id: 'tr-u6-ev4',
    unit: 6,
    dir: 'en-vi',
    source: 'Unit 6 - Anh → Việt (Câu 4)',
    prompt: 'Businesses are now investing in dedicated rooms with high-definition monitors for remote collaboration and virtual meetings.',
    hints: ['dedicated rooms: phòng chuyên dụng', 'high-definition monitors: màn hình độ phân giải cao', 'remote collaboration: cộng tác từ xa'],
    answer: 'Các doanh nghiệp hiện đang đầu tư vào các phòng chuyên dụng được trang bị màn hình độ phân giải cao để phục vụ cộng tác từ xa và họp trực tuyến.'
  },
  {
    id: 'tr-u6-ev5',
    unit: 6,
    dir: 'en-vi',
    source: 'Unit 6 - Anh → Việt (Câu 5)',
    prompt: 'The software uses data compression to reduce the size of files stored in the shopping basket, making downloads faster.',
    hints: ['reduce the size of files: giảm kích thước tệp', 'making downloads faster: giúp tải xuống nhanh hơn'],
    answer: 'Phần mềm sử dụng tính năng nén dữ liệu để giảm kích thước các tệp được lưu trong giỏ hàng, giúp việc tải xuống nhanh hơn.'
  },
  {
    id: 'tr-u6-ve1',
    unit: 6,
    dir: 'vi-en',
    source: 'Unit 6 - Việt → Anh (Câu 1)',
    prompt: 'Với sự gia tăng của ví điện tử, người tiêu dùng có thể thanh toán nhanh chóng bằng công nghệ NFC (Giao tiếp trường gần).',
    hints: ['With the rise of e-wallets', 'make quick payments using NFC (Near Field Communication) technology'],
    answer: 'With the rise of e-wallets, consumers can make quick payments using NFC (Near Field Communication) technology.'
  },
  {
    id: 'tr-u6-ve2',
    unit: 6,
    dir: 'vi-en',
    source: 'Unit 6 - Việt → Anh (Câu 2)',
    prompt: 'Các công ty hiện tích hợp mạng xã hội doanh nghiệp để thúc đẩy giao tiếp cùng với hệ thống nhắn tin tức thời truyền thống.',
    hints: ['integrate enterprise social media', 'boost / enhance communication', 'alongside traditional instant messaging systems'],
    answer: 'Companies now integrate enterprise social media to boost communication alongside traditional instant messaging systems.'
  },
  {
    id: 'tr-u6-ve3',
    unit: 6,
    dir: 'vi-en',
    source: 'Unit 6 - Việt → Anh (Câu 3)',
    prompt: 'Văn phòng mới có một phòng chuyên dụng được trang bị màn hình độ nét cao để hội nghị truyền hình.',
    hints: ['a dedicated room equipped with', 'high-definition monitors', 'for video conferencing'],
    answer: 'The new office has a dedicated room equipped with high-definition monitors for video conferencing.'
  },
  {
    id: 'tr-u6-ve4',
    unit: 6,
    dir: 'vi-en',
    source: 'Unit 6 - Việt → Anh (Câu 4)',
    prompt: 'Các trang web thương mại điện tử ngày càng chấp nhận thanh toán qua ví điện tử, giúp giao dịch nhanh hơn và an toàn hơn.',
    hints: ['increasingly accept payments via e-wallets', 'making transactions faster and safer / more secure'],
    answer: 'E-commerce websites increasingly accept payments via e-wallets, making transactions faster and more secure.'
  },
  {
    id: 'tr-u6-ve5',
    unit: 6,
    dir: 'vi-en',
    source: 'Unit 6 - Việt → Anh (Câu 5)',
    prompt: 'Trong các phòng hội nghị công nghệ cao, bảng điều khiển và màn hình độ nét cao là cần thiết cho các bài thuyết trình hiệu quả.',
    hints: ['high-tech conference rooms', 'control panels and high-definition monitors', 'essential for effective presentations'],
    answer: 'In high-tech conference rooms, control panels and high-definition monitors are essential for effective presentations.'
  }
];
