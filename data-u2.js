// Dữ liệu Unit 2: IT Systems (Trang 8-15, Seft study 1 full.pdf)

VOCAB_DATA[2] = [
  { id: 'v2-1', en: 'system specifications', vi: 'bản đặc tả hệ thống, thông số hệ thống', note: 'Thông tin chi tiết về cấu hình phần cứng và phần mềm của máy tính' },
  { id: 'v2-2', en: 'peripherals', vi: 'thiết bị ngoại vi', note: 'Các thiết bị gắn thêm như chuột, bàn phím, máy in' },
  { id: 'v2-3', en: 'internal hardware', vi: 'phần cứng bên trong', note: 'Linh kiện nằm trong thùng máy như CPU, RAM, bo mạch chủ' },
  { id: 'v2-4', en: 'external drive', vi: 'ổ đĩa ngoài', note: 'Ổ cứng di động kết nối bên ngoài qua cổng USB' },
  { id: 'v2-5', en: 'hard disk drive', vi: 'ổ đĩa cứng', note: 'Thiết bị lưu trữ dữ liệu chính truyền thống (HDD)' },
  { id: 'v2-6', en: 'optical drive', vi: 'ổ đĩa quang', note: 'Ổ đọc/ghi đĩa CD, DVD bằng tia laser' },
  { id: 'v2-7', en: 'solid state drive (SSD)', vi: 'ổ đĩa thể rắn', note: 'Ổ lưu trữ dùng chip nhớ flash, nhanh và bền hơn HDD' },
  { id: 'v2-8', en: 'power supply unit', vi: 'bộ cấp nguồn', note: 'Thiết bị chuyển đổi điện xoay chiều thành nguồn điện cho máy tính (PSU)' },
  { id: 'v2-9', en: 'audio socket', vi: 'cổng âm thanh', note: 'Giắc cắm tai nghe hoặc loa trên máy tính' },
  { id: 'v2-10', en: 'DIMM (dual in-line memory module) slot', vi: 'khe cắm DIMM', note: 'Khe cắm thanh nhớ RAM trên bo mạch chủ' },
  { id: 'v2-11', en: 'Ethernet connector', vi: 'đầu nối Ethernet', note: 'Cổng cắm dây mạng LAN (RJ45) để kết nối Internet' },
  { id: 'v2-12', en: 'graphics card socket', vi: 'khe cắm card đồ họa', note: 'Khe cắm mở rộng (PCIe) để gắn card màn hình' },
  { id: 'v2-13', en: 'SATA socket', vi: 'khe cắm SATA', note: 'Cổng kết nối ổ cứng HDD/SSD bên trong thùng máy' },
  { id: 'v2-14', en: 'USB port', vi: 'cổng USB', note: 'Cổng kết nối đa năng cho ổ cứng ngoài, chuột, bàn phím...' },
  { id: 'v2-15', en: 'dual-', vi: 'hai (kép)', note: 'Tiền tố chỉ số lượng 2, ví dụ dual-core (lõi kép)' },
  { id: 'v2-16', en: 'mega-', vi: 'triệu', note: 'Tiền tố đơn vị chỉ một triệu (10^6)' },
  { id: 'v2-17', en: 'giga-', vi: 'tỷ', note: 'Tiền tố đơn vị chỉ một tỷ (10^9)' },
  { id: 'v2-18', en: 'tera-', vi: 'ngàn tỷ', note: 'Tiền tố đơn vị chỉ một ngàn tỷ (10^12)' },
  { id: 'v2-19', en: 'quad', vi: 'bốn', note: 'Chỉ số lượng 4, ví dụ quad-core (4 nhân)' },
  { id: 'v2-20', en: 'screen resolution', vi: 'độ phân giải màn hình', note: 'Số lượng điểm ảnh (pixel) màn hình có thể hiển thị' },
  { id: 'v2-21', en: 'administration staff', vi: 'nhân viên quản trị', note: 'Đội ngũ quản trị hệ thống và văn phòng' },
  { id: 'v2-22', en: 'server', vi: 'máy chủ', note: 'Máy tính điều phối hoặc cung cấp dữ liệu cho các máy trong mạng' },
  { id: 'v2-23', en: 'processor', vi: 'bộ vi xử lý', note: 'Thành phần xử lý lệnh và tính toán (CPU)' },
  { id: 'v2-24', en: 'virtual reality goggles', vi: 'kính thực tế ảo', note: 'Thiết bị đeo mắt hiển thị hình ảnh tương tác 3D/ảo' },
  { id: 'v2-25', en: 'projector', vi: 'máy chiếu', note: 'Thiết bị chiếu hình ảnh lên màn chiếu lớn' },
  { id: 'v2-26', en: 'cable', vi: 'dây cáp', note: 'Dây dẫn dùng để truyền điện hoặc tín hiệu mạng/dữ liệu' },
  { id: 'v2-27', en: 'plug/unplug', vi: 'cắm/rút', note: 'Thao tác cắm hoặc rút dây cáp/thiết bị' },
  { id: 'v2-28', en: 'split', vi: 'tách ra', note: 'Chia nhỏ ổ đĩa hoặc luồng dữ liệu' },
  { id: 'v2-29', en: 'prow', vi: 'mũi nhọn', note: 'Phần đầu nhọn' },
  { id: 'v2-30', en: 'partition', vi: 'phân vùng', note: 'Chia ổ cứng thành các vùng lưu trữ logic riêng biệt' },
  { id: 'v2-31', en: 'the boot drive', vi: 'ổ đĩa khởi động', note: 'Ổ đĩa chứa hệ điều hành để máy tính khởi động' },
  { id: 'v2-32', en: 'boot/ reboot', vi: 'khởi động/ khởi động lại', note: 'Bật máy tính hoặc khởi động lại hệ thống' },
  { id: 'v2-33', en: 'the BIOS (Basic Input/Output System)', vi: 'hệ thống thông tin đầu vào đầu ra cơ bản', note: 'Chương trình nền tảng khởi chạy phần cứng khi bật máy' },
  { id: 'v2-34', en: 'back up', vi: 'sao lưu', note: 'Sao chép và lưu giữ dữ liệu dự phòng để tránh mất mát' },
  { id: 'v2-35', en: 'the license term', vi: 'điều khoản cấp phép', note: 'Quy định pháp lý về quyền sử dụng phần mềm' },
  { id: 'v2-36', en: 'open source software', vi: 'phần mềm nguồn mở', note: 'Phần mềm công khai mã nguồn, miễn phí sử dụng và chỉnh sửa' },
  { id: 'v2-37', en: 'vendor', vi: 'nhà cung cấp', note: 'Đơn vị bán sản phẩm hoặc giải pháp CNTT' },
  { id: 'v2-38', en: 'appropriate', vi: 'phù hợp', note: 'Thích hợp với yêu cầu hoặc tình huống' },
  { id: 'v2-39', en: 'replace', vi: 'thay thế', note: 'Đổi thiết bị/linh kiện cũ bằng cái mới' },
  { id: 'v2-40', en: 'recommendation', vi: 'khuyến nghị', note: 'Lời khuyên hoặc đề xuất giải pháp phù hợp' }
];

MC_DATA.push(
  {
    id: 'u2-mc-1',
    unit: 2,
    source: 'Unit 2 - Câu 1',
    q: 'The _____ provides information about the components and capabilities of the computer.',
    vi: '_____ cung cấp thông tin về các thành phần và khả năng của máy tính.',
    viFull: 'Bản đặc tả hệ thống (system specifications) cung cấp thông tin về các thành phần và khả năng của máy tính.',
    options: ['peripherals', 'system specifications', 'internal hardware', 'monitor'],
    answer: 1,
    explain: '"System specifications" (thông số/đặc tả hệ thống) là tài liệu liệt kê chi tiết cấu hình phần cứng, phần mềm và năng lực của máy tính.'
  },
  {
    id: 'u2-mc-2',
    unit: 2,
    source: 'Unit 2 - Câu 2',
    q: 'The keyboard and mouse are examples of _____.',
    vi: 'Bàn phím và chuột là những ví dụ về _____.',
    viFull: 'Bàn phím và chuột là những ví dụ về thiết bị ngoại vi (peripherals).',
    options: ['internal hardware', 'peripherals', 'power supply unit', 'screen'],
    answer: 1,
    explain: 'Bàn phím và chuột là các thiết bị gắn bên ngoài máy tính, thuộc nhóm thiết bị ngoại vi ("peripherals"), không phải phần cứng bên trong (internal hardware).'
  },
  {
    id: 'u2-mc-3',
    unit: 2,
    source: 'Unit 2 - Câu 3',
    q: 'The CPU is part of the _____ of a computer.',
    vi: 'CPU là một phần thuộc _____ của máy tính.',
    viFull: 'CPU là một phần thuộc phần cứng bên trong (internal hardware) của máy tính.',
    options: ['peripherals', 'external drive', 'internal hardware', 'optical drive'],
    answer: 2,
    explain: 'CPU (bộ xử lý trung tâm) gắn trực tiếp trên bo mạch chủ bên trong thân máy, nên thuộc "internal hardware" (phần cứng bên trong).'
  },
  {
    id: 'u2-mc-4',
    unit: 2,
    source: 'Unit 2 - Câu 4',
    q: 'She stored the backup files on an _____.',
    vi: 'Cô ấy đã lưu các tệp sao lưu trên một _____.',
    viFull: 'Cô ấy đã lưu các tệp sao lưu trên một ổ đĩa ngoài (external drive).',
    options: ['monitor', 'external drive', 'audio socket', 'DIMM slot'],
    answer: 1,
    explain: 'Để lưu trữ tệp sao lưu (backup files), cần một thiết bị lưu trữ như "external drive" (ổ đĩa ngoài); hơn nữa mạo từ "an" trước chỗ trống cũng khớp với từ bắt đầu bằng nguyên âm "external".'
  },
  {
    id: 'u2-mc-5',
    unit: 2,
    source: 'Unit 2 - Câu 5',
    q: "The _____ is where most of the computer's data is stored.",
    vi: '_____ là nơi lưu trữ phần lớn dữ liệu của máy tính.',
    viFull: 'Ổ đĩa cứng (hard disk drive) là nơi lưu trữ phần lớn dữ liệu của máy tính.',
    options: ['monitor', 'power supply unit', 'printer', 'hard disk drive'],
    answer: 3,
    explain: '"Hard disk drive" (ổ đĩa cứng) là thiết bị lưu trữ chính chứa hệ điều hành, phần mềm và dữ liệu của máy tính; monitor/printer dùng để hiển thị/in, PSU dùng cấp nguồn.'
  },
  {
    id: 'u2-mc-6',
    unit: 2,
    source: 'Unit 2 - Câu 6',
    q: 'DVDs and CDs are used in the _____.',
    vi: 'Đĩa DVD và CD được sử dụng trong _____.',
    viFull: 'Đĩa DVD và CD được sử dụng trong ổ đĩa quang (optical drive).',
    options: ['Ethernet connector', 'solid state drive', 'optical drive', 'audio socket'],
    answer: 2,
    explain: 'Đĩa CD/DVD đọc bằng tia quang học nên chạy trong ổ đĩa quang ("optical drive").'
  },
  {
    id: 'u2-mc-7',
    unit: 2,
    source: 'Unit 2 - Câu 7',
    q: 'He plugged his _____ into the computer to listen to music.',
    vi: 'Anh ấy đã cắm _____ của mình vào máy tính để nghe nhạc.',
    viFull: 'Anh ấy đã cắm tai nghe (headphones) của mình vào máy tính để nghe nhạc.',
    options: ['keyboard', 'headphones', 'monitor', 'power supply unit'],
    answer: 1,
    explain: 'Cụm từ khóa "to listen to music" (để nghe nhạc) xác định thiết bị cần cắm là tai nghe ("headphones").'
  },
  {
    id: 'u2-mc-8',
    unit: 2,
    source: 'Unit 2 - Câu 8',
    q: 'She typed her report using the _____.',
    vi: 'Cô ấy đã gõ báo cáo của mình bằng _____.',
    viFull: 'Cô ấy đã gõ báo cáo của mình bằng bàn phím (keyboard).',
    options: ['keyboard', 'mouse', 'printer', 'solid state drive'],
    answer: 0,
    explain: 'Động từ "typed" (gõ văn bản) đi liền với thiết bị nhập ký tự là bàn phím ("keyboard").'
  },
  {
    id: 'u2-mc-9',
    unit: 2,
    source: 'Unit 2 - Câu 9',
    q: 'A _____ is faster and more durable than a traditional hard drive.',
    vi: 'Một _____ nhanh hơn và bền hơn so với ổ đĩa cứng truyền thống.',
    viFull: 'Một ổ đĩa thể rắn (solid state drive) nhanh hơn và bền hơn so với ổ đĩa cứng truyền thống.',
    options: ['graphics card socket', 'DIMM slot', 'solid state drive', 'SATA socket'],
    answer: 2,
    explain: 'Ổ SSD ("solid state drive") không dùng đĩa từ quay cơ học nên truy xuất nhanh hơn và chống sốc bền bỉ hơn HDD truyền thống.'
  },
  {
    id: 'u2-mc-10',
    unit: 2,
    source: 'Unit 2 - Câu 10',
    q: 'The _____ allows you to point and click on items on the screen.',
    vi: '_____ cho phép bạn trỏ và nhấp vào các mục trên màn hình.',
    viFull: 'Con chuột (mouse) cho phép bạn trỏ và nhấp vào các mục trên màn hình.',
    options: ['memory', 'mouse', 'monitor', 'keyboard'],
    answer: 1,
    explain: 'Thao tác "point and click" (trỏ và nhấp) là chức năng đặc trưng của chuột máy tính ("mouse").'
  },
  {
    id: 'u2-mc-11',
    unit: 2,
    source: 'Unit 2 - Câu 11',
    q: "The computer's _____ determines how many programs it can run simultaneously.",
    vi: '_____ của máy tính quyết định số lượng chương trình mà nó có thể chạy đồng thời.',
    viFull: 'Bộ nhớ (memory) của máy tính quyết định số lượng chương trình mà nó có thể chạy đồng thời.',
    options: ['memory', 'printer', 'screen', 'processor'],
    answer: 0,
    explain: 'Dung lượng bộ nhớ RAM ("memory") quyết định khả năng nạp và chạy đồng thời (simultaneously) nhiều chương trình cùng lúc; trong khi processor quyết định tốc độ xử lý.'
  },
  {
    id: 'u2-mc-12',
    unit: 2,
    source: 'Unit 2 - Câu 12',
    q: 'The _____ displays the output from the computer.',
    vi: '_____ hiển thị kết quả đầu ra từ máy tính.',
    viFull: 'Màn hình máy tính (monitor) hiển thị kết quả đầu ra từ máy tính.',
    options: ['power supply unit', 'monitor', 'optical drive', 'USB port'],
    answer: 1,
    explain: 'Thiết bị đầu ra chuyên hiển thị hình ảnh từ máy tính là màn hình ("monitor").'
  },
  {
    id: 'u2-mc-13',
    unit: 2,
    source: 'Unit 2 - Câu 13',
    q: 'The _____ converts electrical power from an outlet into usable power for the computer.',
    vi: '_____ chuyển đổi điện năng từ ổ cắm thành nguồn điện sử dụng được cho máy tính.',
    viFull: 'Bộ cấp nguồn (power supply unit) chuyển đổi điện năng từ ổ cắm thành nguồn điện sử dụng được cho máy tính.',
    options: ['power supply unit', 'monitor', 'screen', 'memory'],
    answer: 0,
    explain: 'Từ khóa "converts electrical power" (chuyển đổi nguồn điện) là chức năng của bộ nguồn máy tính ("power supply unit").'
  },
  {
    id: 'u2-mc-14',
    unit: 2,
    source: 'Unit 2 - Câu 14',
    q: 'He looked at the _____ to see the output from his computer.',
    vi: 'Anh ấy nhìn vào _____ để xem kết quả đầu ra từ máy tính của mình.',
    viFull: 'Anh ấy nhìn vào màn hình hiển thị (screen) để xem kết quả đầu ra từ máy tính của mình.',
    options: ['monitor', 'screen', 'audio socket', 'power supply unit'],
    answer: 1,
    explain: 'Trong cụm "look at the ___", từ tự nhiên nhất chỉ bề mặt hiển thị để quan sát thông tin là "screen" (màn hình hiển thị); "monitor" thường dùng cho thiết bị phần cứng (như ở câu 12 và 35).'
  },
  {
    id: 'u2-mc-15',
    unit: 2,
    source: 'Unit 2 - Câu 15',
    q: 'He plugged his headphones into the _____ on his computer.',
    vi: 'Anh ấy cắm tai nghe vào _____ trên máy tính của mình.',
    viFull: 'Anh ấy cắm tai nghe vào cổng âm thanh (audio socket) trên máy tính của mình.',
    options: ['DIMM slot', 'Ethernet connector', 'SATA socket', 'audio socket'],
    answer: 3,
    explain: 'Tai nghe (headphones) truyền tín hiệu âm thanh nên phải cắm vào cổng âm thanh ("audio socket").'
  },
  {
    id: 'u2-mc-16',
    unit: 2,
    source: 'Unit 2 - Câu 16',
    q: 'He added more RAM by inserting it into the _____ on the motherboard.',
    vi: 'Anh ấy gắn thêm RAM bằng cách cắm nó vào _____ trên bo mạch chủ.',
    viFull: 'Anh ấy gắn thêm RAM bằng cách cắm nó vào khe cắm DIMM (DIMM slot) trên bo mạch chủ.',
    options: ['DIMM slot', 'Ethernet connector', 'USB port', 'graphics card socket'],
    answer: 0,
    explain: 'Thanh nhớ RAM trên máy tính được lắp vào khe cắm DIMM ("DIMM slot" - Dual In-line Memory Module) trên bo mạch chủ.'
  },
  {
    id: 'u2-mc-17',
    unit: 2,
    source: 'Unit 2 - Câu 17',
    q: 'To connect to the internet, he plugged the cable into the _____.',
    vi: 'Để kết nối Internet, anh ấy đã cắm dây cáp vào _____.',
    viFull: 'Để kết nối Internet, anh ấy đã cắm dây cáp vào đầu nối Ethernet (Ethernet connector).',
    options: ['SATA socket', 'audio socket', 'Ethernet connector', 'monitor'],
    answer: 2,
    explain: 'Dây cáp mạng nối Internet được cắm vào cổng mạng Ethernet ("Ethernet connector").'
  },
  {
    id: 'u2-mc-18',
    unit: 2,
    source: 'Unit 2 - Câu 18',
    q: 'The _____ is where the graphics card is installed.',
    vi: '_____ là nơi lắp đặt card đồ họa.',
    viFull: 'Khe cắm card đồ họa (graphics card socket) là nơi lắp đặt card đồ họa.',
    options: ['SATA socket', 'USB port', 'Ethernet connector', 'graphics card socket'],
    answer: 3,
    explain: 'Card đồ họa ("graphics card") được gắn vào khe cắm card đồ họa ("graphics card socket").'
  },
  {
    id: 'u2-mc-19',
    unit: 2,
    source: 'Unit 2 - Câu 19',
    q: 'He connected his external hard drive using the _____.',
    vi: 'Anh ấy đã kết nối ổ cứng ngoài của mình bằng cách sử dụng _____.',
    viFull: 'Anh ấy đã kết nối ổ cứng ngoài của mình bằng cách sử dụng cổng USB (USB port).',
    options: ['SATA socket', 'USB port', 'Ethernet connector', 'audio socket'],
    answer: 1,
    explain: 'Ổ cứng gắn ngoài ("external hard drive") kết nối với máy tính qua cổng ngoại vi phổ biến là cổng USB ("USB port"), còn SATA là cổng ổ cứng bên trong.'
  },
  {
    id: 'u2-mc-20',
    unit: 2,
    source: 'Unit 2 - Câu 20',
    q: 'The computer had a _____ core processor for better performance.',
    vi: 'Máy tính có bộ vi xử lý _____ nhân để đạt hiệu năng tốt hơn.',
    viFull: 'Máy tính có bộ vi xử lý hai nhân (dual core processor) để đạt hiệu năng tốt hơn.',
    options: ['dual', 'mega', 'giga', 'nano'],
    answer: 0,
    explain: '"Dual-core processor" là thuật ngữ chuẩn chỉ bộ vi xử lý hai nhân (lõi kép); mega, giga, nano là tiền tố đo lường.'
  },
  {
    id: 'u2-mc-21',
    unit: 2,
    source: 'Unit 2 - Câu 21',
    q: 'He upgraded his computer to have _____ the processing power.',
    vi: 'Anh ấy nâng cấp máy tính để có sức mạnh xử lý gấp _____ (bốn lần).',
    viFull: 'Anh ấy nâng cấp máy tính để có sức mạnh xử lý gấp bốn lần (quad).',
    options: ['quad', 'nano', 'dual', 'micro'],
    answer: 0,
    explain: 'Trong các tiền tố ở Unit 2, sau "dual" (2) thì nâng cấp mạnh hơn là "quad" (4 — ví dụ 4 nhân / gấp 4 sức mạnh xử lý); nano và micro là tiền tố kích thước nhỏ (10^-9 và 10^-6).'
  },
  {
    id: 'u2-mc-22',
    unit: 2,
    source: 'Unit 2 - Câu 22',
    q: 'The _____ technology allowed for very small components in the device.',
    vi: 'Công nghệ _____ cho phép tạo ra các linh kiện cực kỳ nhỏ trong thiết bị.',
    viFull: 'Công nghệ nano (nano) cho phép tạo ra các linh kiện cực kỳ nhỏ trong thiết bị.',
    options: ['giga', 'tera', 'micro', 'nano'],
    answer: 3,
    explain: '"Nano" (10^-9) nhỏ hơn "micro" (10^-6) gấp 1.000 lần; cụm "nanotechnology" (công nghệ nano) tạo ra các linh kiện siêu nhỏ ("very small components").'
  },
  {
    id: 'u2-mc-23',
    unit: 2,
    source: 'Unit 2 - Câu 23',
    q: 'He checked the _____ to ensure the display was clear and sharp.',
    vi: 'Anh ấy đã kiểm tra _____ để đảm bảo hình ảnh hiển thị rõ nét.',
    viFull: 'Anh ấy đã kiểm tra độ phân giải màn hình (screen resolution) để đảm bảo hình ảnh hiển thị rõ nét.',
    options: ['administration staff', 'processor', 'screen resolution', 'server'],
    answer: 2,
    explain: 'Độ rõ nét của hiển thị ("clear and sharp") phụ thuộc trực tiếp vào độ phân giải màn hình ("screen resolution").'
  },
  {
    id: 'u2-mc-24',
    unit: 2,
    source: 'Unit 2 - Câu 24',
    q: 'If we _____ 10 by 4.6, we get 46.',
    vi: 'Nếu ta _____ 10 với 4,6, ta được 46.',
    viFull: 'Nếu ta nhân (multiply) 10 với 4,6, ta được 46.',
    options: ['multiply', 'divide', 'subtract', 'plus'],
    answer: 0,
    explain: 'Phép tính 10 × 4.6 = 46 là phép nhân ("multiply ... by ..."). (Trong bản in PDF ghi "muiltiply", web chuẩn hóa thành "multiply").'
  },
  {
    id: 'u2-mc-25',
    unit: 2,
    source: 'Unit 2 - Câu 25',
    q: 'If we _____ 30.8 by 2, we get 15.4.',
    vi: 'Nếu ta _____ 30,8 cho 2, ta được 15,4.',
    viFull: 'Nếu ta chia (divide) 30,8 cho 2, ta được 15,4.',
    options: ['multiply', 'divide', 'subtract', 'plus'],
    answer: 1,
    explain: 'Phép tính 30.8 ÷ 2 = 15.4 là phép chia ("divide ... by ...").'
  },
  {
    id: 'u2-mc-26',
    unit: 2,
    source: 'Unit 2 - Câu 26',
    q: 'If we _____ 2.5 from 30, we get 27.5.',
    vi: 'Nếu ta _____ 2,5 khỏi 30, ta được 27,5.',
    viFull: 'Nếu ta trừ (subtract) 2,5 khỏi 30, ta được 27,5.',
    options: ['multiply', 'divide', 'subtract', 'plus'],
    answer: 2,
    explain: 'Phép tính 30 − 2.5 = 27.5 là phép trừ ("subtract ... from ...").'
  },
  {
    id: 'u2-mc-27',
    unit: 2,
    source: 'Unit 2 - Câu 27',
    q: 'The _____ of 30.7 and 2.5 is 33.2.',
    vi: '_____ của 30,7 và 2,5 là 33,2.',
    viFull: 'Tổng (sum) của 30,7 và 2,5 là 33,2.',
    options: ['multiply', 'divide', 'subtract', 'sum'],
    answer: 3,
    explain: 'Phép tính 30.7 + 2.5 = 33.2 là phép cộng; hơn nữa sau mạo từ "The" cần danh từ -> "sum" (tổng).'
  },
  {
    id: 'u2-mc-28',
    unit: 2,
    source: 'Unit 2 - Câu 28',
    q: 'Which prefix is correct for the number 0.000000001?',
    vi: 'Tiền tố nào đúng cho con số 0.000000001?',
    viFull: 'Tiền tố đúng cho con số 0.000000001 (một phần tỷ) là nano-.',
    options: ['tera-', 'giga-', 'nano-', 'micro-'],
    answer: 2,
    explain: 'Số 0.000000001 = 10^-9 (một phần tỷ), tương ứng với tiền tố "nano-". (micro- = 10^-6, giga- = 10^9, tera- = 10^12).'
  },
  {
    id: 'u2-mc-29',
    unit: 2,
    source: 'Unit 2 - Câu 29',
    q: '......... are not used for permanent storage?',
    vi: '......... không được sử dụng để lưu trữ lâu dài?',
    viFull: 'Bộ nhớ RAM (RAMS) không được sử dụng để lưu trữ lâu dài.',
    options: ['RAMS', 'ROMS', 'Disk drives', 'Hard disks'],
    answer: 0,
    explain: 'RAM là bộ nhớ khả biến (volatile) chỉ lưu dữ liệu tạm thời khi máy đang bật và bị xóa sạch khi tắt nguồn, nên không dùng để lưu trữ lâu dài (permanent storage).'
  },
  {
    id: 'u2-mc-30',
    unit: 2,
    source: 'Unit 2 - Câu 30',
    q: 'What are the results produced by a computer?',
    vi: 'Kết quả do máy tính tạo ra được gọi là gì?',
    viFull: 'Kết quả do máy tính xử lý và tạo ra là thông tin (information).',
    options: ['input', 'devices', 'monitor', 'information'],
    answer: 3,
    explain: 'Trong quy trình xử lý của máy tính: dữ liệu thô (data) là đầu vào (input), còn kết quả sau xử lý là thông tin có ý nghĩa ("information").'
  },
  {
    id: 'u2-mc-31',
    unit: 2,
    source: 'Unit 2 - Câu 31',
    q: 'Physical parts that make up a computer system is called .........',
    vi: 'Các bộ phận vật lý cấu thành nên hệ thống máy tính được gọi là .........',
    viFull: 'Các bộ phận vật lý cấu thành nên hệ thống máy tính được gọi là phần cứng (hardware).',
    options: ['hardware', 'software', 'data', 'peripheral'],
    answer: 0,
    explain: '"Hardware" (phần cứng) chỉ toàn bộ các thành phần vật lý sờ chạm được tạo nên hệ thống máy tính ("physical parts").'
  },
  {
    id: 'u2-mc-32',
    unit: 2,
    source: 'Unit 2 - Câu 32',
    q: 'What is the function of the control unit?',
    vi: 'Chức năng của khối điều khiển (control unit) là gì?',
    viFull: 'Chức năng của khối điều khiển là kiểm tra lệnh và kích hoạt các thành phần khác của máy tính (examines instructions and activate other PC\'s components).',
    options: [
      "examines instructions and activate other PC's components.",
      'store and control information.',
      'performs mathematic calculations.',
      'converts programming language into machine code.'
    ],
    answer: 0,
    explain: 'Control Unit (CU) trong CPU có nhiệm vụ đọc/kiểm tra các chỉ thị lệnh và phát tín hiệu điều phối, kích hoạt các bộ phận khác của PC thực thi. (Phép toán do ALU thực hiện).'
  },
  {
    id: 'u2-mc-33',
    unit: 2,
    source: 'Unit 2 - Câu 33',
    q: 'Which one is not an internal component?',
    vi: 'Thành phần nào sau đây KHÔNG phải là linh kiện bên trong máy tính?',
    viFull: 'Modem không phải là linh kiện bên trong (được xếp vào nhóm thiết bị ngoại vi/mạng kết nối bên ngoài).',
    options: ['power supply unit', 'optical drive', 'memory', 'modem'],
    answer: 3,
    explain: 'Bộ nguồn (power supply unit), ổ đĩa quang (optical drive) và bộ nhớ (memory/RAM) đều nằm bên trong thùng máy; trong bài học hệ thống máy tính, modem được xếp là thiết bị mạng gắn ngoài.'
  },
  {
    id: 'u2-mc-34',
    unit: 2,
    source: 'Unit 2 - Câu 34',
    q: 'What is the function of "space bar" key?',
    vi: 'Chức năng của phím "space bar" (phím cách) là gì?',
    viFull: 'Chức năng của phím cách là tạo ra một khoảng trống (It produces a blank space).',
    options: [
      'It removes the character on the left.',
      'It produces a blank space.',
      'It moves the cursor to the beginning of a new line.',
      'It works with combination with other keys to produce special actions.'
    ],
    answer: 1,
    explain: 'Phím Space bar tạo khoảng trắng giữa các từ ("produces a blank space"). Đáp án A là Backspace, C là Enter, D là phím tổ hợp như Ctrl/Alt/Shift.'
  },
  {
    id: 'u2-mc-35',
    unit: 2,
    source: 'Unit 2 - Câu 35',
    q: 'A monitor is ............ device which displays data.',
    vi: 'Màn hình là ............ thiết bị hiển thị dữ liệu.',
    viFull: 'Màn hình là một thiết bị đầu ra (an output) dùng để hiển thị dữ liệu.',
    options: ['an input', 'a storage', 'an output', 'screen'],
    answer: 2,
    explain: 'Màn hình xuất hình ảnh ra cho người dùng xem nên là thiết bị đầu ra ("an output device").'
  }
);

MATCHING_DATA[2] = {
  title: 'Unit 2: IT Systems - Part 3 Matching (Trang 13)',
  pairs: [
    {
      id: 'm2-1',
      term: 'system specifications',
      termVi: 'bản đặc tả hệ thống',
      letter: 'J',
      def: "The details about a computer's hardware and software configuration.",
      defVi: 'Thông tin chi tiết về cấu hình phần cứng và phần mềm của máy tính.',
      explain: 'System specifications mô tả chi tiết cấu hình phần cứng và phần mềm ("hardware and software configuration") của một máy tính.'
    },
    {
      id: 'm2-2',
      term: 'peripherals',
      termVi: 'thiết bị ngoại vi',
      letter: 'G',
      def: 'Additional devices connected to a computer, such as a mouse, keyboard, or printer',
      defVi: 'Các thiết bị gắn thêm vào máy tính như chuột, bàn phím hoặc máy in',
      explain: 'Peripherals là các thiết bị bổ sung gắn bên ngoài ("Additional devices connected to a computer") như chuột, bàn phím, máy in.'
    },
    {
      id: 'm2-3',
      term: 'power supply unit',
      termVi: 'bộ cấp nguồn',
      letter: 'F',
      def: 'A device that provides power to a computer.',
      defVi: 'Thiết bị cung cấp nguồn điện cho máy tính.',
      explain: 'Power supply unit (PSU) có chức năng cấp nguồn điện cho toàn bộ máy tính ("provides power to a computer").'
    },
    {
      id: 'm2-4',
      term: 'screen resolution',
      termVi: 'độ phân giải màn hình',
      letter: 'I',
      def: 'the measurement of how many pixels your screen can display',
      defVi: 'thước đo số lượng điểm ảnh mà màn hình của bạn có thể hiển thị',
      explain: 'Screen resolution đo bằng số lượng điểm ảnh ("how many pixels your screen can display").'
    },
    {
      id: 'm2-5',
      term: 'server',
      termVi: 'máy chủ',
      letter: 'A',
      def: 'controls or supplies information to several computers connected in a network',
      defVi: 'điều khiển hoặc cung cấp thông tin cho nhiều máy tính kết nối trong một mạng',
      explain: 'Server (máy chủ) quản lý và cấp dữ liệu/tài nguyên cho nhiều máy trạm trong mạng ("several computers connected in a network").'
    },
    {
      id: 'm2-6',
      term: 'virtual reality goggles',
      termVi: 'kính thực tế ảo',
      letter: 'C',
      def: 'eyewear which functions as a display device, enables the wearer to view and interact with a series of computer-generated images',
      defVi: 'thiết bị đeo mắt hoạt động như màn hình hiển thị, cho phép người đeo xem và tương tác với chuỗi hình ảnh do máy tính tạo ra',
      explain: '"Goggles" là kính đeo mắt ("eyewear") cho phép nhìn và tương tác với thế giới hình ảnh ảo do máy tính tạo ra.'
    },
    {
      id: 'm2-7',
      term: 'a boot drive',
      termVi: 'ổ đĩa khởi động',
      letter: 'H',
      def: 'A storage device from which a computer starts its operating system',
      defVi: 'Thiết bị lưu trữ mà từ đó máy tính khởi động hệ điều hành',
      explain: 'Boot drive là ổ đĩa chứa và dùng để khởi động hệ điều hành ("starts its operating system").'
    },
    {
      id: 'm2-8',
      term: 'back up',
      termVi: 'sao lưu',
      letter: 'B',
      def: 'The process of copying and saving data to prevent loss',
      defVi: 'Quá trình sao chép và lưu lại dữ liệu để phòng ngừa mất mát',
      explain: 'Back up là sao chép dự phòng ("copying and saving data") để tránh mất dữ liệu ("prevent loss").'
    },
    {
      id: 'm2-9',
      term: 'open source software',
      termVi: 'phần mềm nguồn mở',
      letter: 'D',
      def: 'A software that is free for anyone to use, modify, and distribute.',
      defVi: 'Phần mềm miễn phí để bất kỳ ai cũng có thể sử dụng, sửa đổi và phân phối.',
      explain: 'Đặc trưng của phần mềm nguồn mở là tự do sử dụng, chỉnh sửa và chia sẻ ("free for anyone to use, modify, and distribute").'
    },
    {
      id: 'm2-10',
      term: 'the vendor',
      termVi: 'nhà cung cấp',
      letter: 'E',
      def: 'a company that sells a particular product',
      defVi: 'một công ty bán một sản phẩm cụ thể',
      explain: 'Vendor nghĩa là bên bán hàng/nhà cung cấp sản phẩm ("a company that sells a particular product").'
    }
  ]
};

CLOZE_DATA.push({
  id: 'cloze-u2-main',
  unit: 2,
  badge: 'Unit 2 - Part 2 Text Completion (Trang 12-13)',
  title: 'IT Systems',
  wordBank: ['businesses', 'store', 'combination', 'crashes', 'browse', 'user-friendly', 'servers', 'tasks', 'communicating', 'connections'],
  paragraphs: [
    {
      en: 'An IT system is a [1] of hardware, software, and networks that work together to manage, process, and store information. Hardware includes physical devices like computers, [2], and routers. Software refers to programs and applications that run on these devices, such as operating systems, word processors, and games.',
      vi: 'Hệ thống CNTT là sự kết hợp giữa phần cứng, phần mềm và mạng lưới hoạt động cùng nhau để quản lý, xử lý và lưu trữ thông tin. Phần cứng bao gồm các thiết bị vật lý như máy tính, máy chủ và bộ định tuyến. Phần mềm chỉ các chương trình và ứng dụng chạy trên các thiết bị này, như hệ điều hành, trình soạn thảo văn bản và trò chơi.'
    },
    {
      en: 'Networks are [3] between devices that allow them to communicate with each other. For example, the Internet is a large network that connects computers all over the world. IT systems help [4] and individuals perform [5] more efficiently. They can [6] large amounts of data, perform complex calculations, and automate repetitive tasks.',
      vi: 'Mạng lưới là các kết nối giữa các thiết bị cho phép chúng giao tiếp với nhau. Ví dụ, Internet là một mạng lớn kết nối máy tính trên khắp thế giới. Hệ thống CNTT giúp các doanh nghiệp và cá nhân thực hiện công việc hiệu quả hơn. Chúng có thể lưu trữ lượng dữ liệu lớn, thực hiện phép tính phức tạp và tự động hóa các tác vụ lặp lại.'
    },
    {
      en: 'A good IT system is reliable, secure, and easy to use. Reliability means the system works well without frequent [7] or errors. Security involves protecting data from unauthorized access and cyber attacks. Ease of use means the system is [8] and people can learn how to use it quickly.',
      vi: 'Một hệ thống CNTT tốt cần đáng tin cậy, bảo mật và dễ sử dụng. Tính tin cậy nghĩa là hệ thống chạy tốt mà không gặp sự cố sập hệ thống hay lỗi thường xuyên. Bảo mật liên quan đến việc bảo vệ dữ liệu khỏi truy cập trái phép và tấn công mạng. Tính dễ sử dụng nghĩa là hệ thống thân thiện với người dùng và mọi người có thể nhanh chóng học cách dùng.'
    },
    {
      en: 'In everyday life, we use IT systems for many things. We use them to [9] the internet, send emails, play games, and manage our finances. In businesses, IT systems help with tasks like managing inventory, processing transactions, and [10] with customers.',
      vi: 'Trong đời sống hàng ngày, chúng ta dùng hệ thống CNTT cho nhiều việc. Ta dùng chúng để duyệt Internet, gửi email, chơi game và quản lý tài chính. Trong doanh nghiệp, hệ thống CNTT hỗ trợ các việc như quản lý kho hàng, xử lý giao dịch và giao tiếp với khách hàng.'
    },
    {
      en: 'Overall, IT systems are essential in our modern world, making life easier and more efficient.',
      vi: 'Nhìn chung, hệ thống CNTT là thiết yếu trong thế giới hiện đại, giúp cuộc sống dễ dàng và hiệu quả hơn.'
    }
  ],
  answers: {
    1: 'combination',
    2: 'servers',
    3: 'connections',
    4: 'businesses',
    5: 'tasks',
    6: 'store',
    7: 'crashes',
    8: 'user-friendly',
    9: 'browse',
    10: 'communicating'
  },
  explanations: {
    1: {
      viFull: 'Một hệ thống CNTT là sự kết hợp (combination) của phần cứng, phần mềm và mạng.',
      explain: 'Cụm "a combination of A, B, and C" nghĩa là sự kết hợp của các thành phần phần cứng, phần mềm và mạng.'
    },
    2: {
      viFull: 'Phần cứng bao gồm các thiết bị vật lý như máy tính, máy chủ (servers) và bộ định tuyến.',
      explain: 'Liệt kê ngang hàng với danh từ số nhiều "computers" và "routers" -> chọn thiết bị phần cứng "servers" (máy chủ).'
    },
    3: {
      viFull: 'Mạng lưới là các kết nối (connections) giữa những thiết bị cho phép chúng giao tiếp với nhau.',
      explain: 'Sau "Networks are" cần danh từ số nhiều định nghĩa mạng -> "connections" (các kết nối).'
    },
    4: {
      viFull: 'Hệ thống CNTT giúp các doanh nghiệp (businesses) và cá nhân thực hiện công việc hiệu quả hơn.',
      explain: 'Đi cặp với "and individuals" (và cá nhân) làm tân ngữ của động từ "help" -> đối tượng tập thể là "businesses" (các doanh nghiệp).'
    },
    5: {
      viFull: 'Hệ thống CNTT giúp doanh nghiệp và cá nhân thực hiện các tác vụ/công việc (tasks) hiệu quả hơn.',
      explain: 'Sau động từ "perform" (thực hiện) cần danh từ -> cụm quen thuộc "perform tasks" (thực hiện nhiệm vụ).'
    },
    6: {
      viFull: 'Chúng có thể lưu trữ (store) một lượng lớn dữ liệu, thực hiện các phép tính phức tạp...',
      explain: 'Sau động từ khuyết thiếu "can" cần động từ nguyên thể tác động lên "large amounts of data" -> "store" (lưu trữ).'
    },
    7: {
      viFull: 'Độ tin cậy nghĩa là hệ thống chạy tốt mà không bị sập hệ thống (crashes) hay lỗi thường xuyên.',
      explain: 'Đi song song với "or errors" (hoặc lỗi) sau "frequent" -> danh từ số nhiều "crashes" (sự cố treo/sập hệ thống).'
    },
    8: {
      viFull: 'Tính dễ sử dụng nghĩa là hệ thống thân thiện với người dùng (user-friendly) và mọi người học cách dùng rất nhanh.',
      explain: 'Giải thích cho "Ease of use" (tính dễ dùng) và sau "is" cần tính từ -> "user-friendly".'
    },
    9: {
      viFull: 'Chúng ta sử dụng chúng để duyệt (browse) Internet, gửi email, chơi game...',
      explain: 'Cụm cố định "browse the internet" (duyệt web/Internet) đứng sau "to".'
    },
    10: {
      viFull: '...quản lý tồn kho, xử lý giao dịch và giao tiếp (communicating) với khách hàng.',
      explain: 'Cấu trúc song song các V-ing sau "like": "managing..., processing..., and communicating with customers".'
    }
  }
});

TRANSLATION_DATA.push(
  {
    id: 'tr-u2-ev1',
    unit: 2,
    dir: 'en-vi',
    source: 'Unit 2 - Anh → Việt (Câu 1)',
    prompt: 'Open-source software is a type of computer program that anyone can use, change, and share. It is different from regular software because the source code is open for everyone to see and modify. This means that anyone who knows how to code can improve the software or fix problems in it.',
    hints: ['Open-source software: phần mềm nguồn mở', 'source code: mã nguồn', 'modify: chỉnh sửa'],
    answer: 'Phần mềm nguồn mở là một loại chương trình máy tính mà bất kỳ ai cũng có thể sử dụng, thay đổi và chia sẻ. Nó khác với phần mềm thông thường vì mã nguồn được công khai cho mọi người xem và chỉnh sửa. Điều này có nghĩa là bất cứ ai biết lập trình đều có thể cải thiện phần mềm hoặc sửa lỗi trong đó.'
  },
  {
    id: 'tr-u2-ev2',
    unit: 2,
    dir: 'en-vi',
    source: 'Unit 2 - Anh → Việt (Câu 2)',
    prompt: 'One of the best things about open-source software is that it is usually free. This makes it accessible to people all over the world. Many popular programs are open-source, like the Firefox web browser and the Linux operating system.',
    hints: ['accessible: dễ tiếp cận', 'operating system: hệ điều hành'],
    answer: 'Một trong những ưu điểm lớn nhất của phần mềm nguồn mở là nó thường miễn phí. Điều này giúp mọi người trên toàn thế giới dễ dàng tiếp cận. Nhiều chương trình phổ biến là phần mềm nguồn mở, chẳng hạn như trình duyệt web Firefox và hệ điều hành Linux.'
  },
  {
    id: 'tr-u2-ev3',
    unit: 2,
    dir: 'en-vi',
    source: 'Unit 2 - Anh → Việt (Câu 3)',
    prompt: 'Open-source software is created by communities of developers who work together. They share their work online, so others can contribute. This collaborative approach leads to faster innovation and more reliable software. Because many eyes are looking at the code, security issues can be found and fixed quickly.',
    hints: ['communities of developers: cộng đồng lập trình viên', 'collaborative approach: cách tiếp cận hợp tác', 'security issues: vấn đề bảo mật'],
    answer: 'Phần mềm nguồn mở được tạo ra bởi cộng đồng các nhà phát triển cùng làm việc với nhau. Họ chia sẻ công việc trực tuyến để những người khác có thể đóng góp. Cách tiếp cận mang tính hợp tác này giúp đổi mới nhanh hơn và tạo ra phần mềm đáng tin cậy hơn. Vì có nhiều người cùng kiểm tra mã nguồn, các lỗ hổng bảo mật có thể được phát hiện và khắc phục nhanh chóng.'
  },
  {
    id: 'tr-u2-ev4',
    unit: 2,
    dir: 'en-vi',
    source: 'Unit 2 - Anh → Việt (Câu 4)',
    prompt: 'Open-source software is important because it promotes sharing, learning, and collaboration. It gives everyone the chance to use and improve technology, making the digital world more inclusive and innovative.',
    hints: ['collaboration: sự hợp tác', 'inclusive: bao trùm / mở rộng cho mọi người', 'innovative: đổi mới, sáng tạo'],
    answer: 'Phần mềm nguồn mở rất quan trọng vì nó thúc đẩy việc chia sẻ, học hỏi và hợp tác. Nó trao cho mọi người cơ hội sử dụng và cải tiến công nghệ, giúp thế giới số trở nên cởi mở và sáng tạo hơn.'
  },
  {
    id: 'tr-u2-ev5',
    unit: 2,
    dir: 'en-vi',
    source: 'Unit 2 - Anh → Việt (Câu 5)',
    prompt: "Sometimes people worry about open-source operating systems. They think that their favourite software won't run on open-source operating systems. However, this isn't true because there is a lot of office software, such as word processors and spreadsheets, for open-source operating systems. In fact, there are many kinds of this software and they work well. It is only special areas, such as graphics design, where proprietary software is clearly better.",
    hints: ['word processors: trình soạn thảo văn bản', 'spreadsheets: bảng tính', 'proprietary software: phần mềm độc quyền/thương mại'],
    answer: 'Đôi khi mọi người lo lắng về các hệ điều hành nguồn mở. Họ nghĩ rằng phần mềm yêu thích của mình sẽ không chạy được trên hệ điều hành nguồn mở. Tuy nhiên, điều này không đúng vì có rất nhiều phần mềm văn phòng, chẳng hạn như trình soạn thảo văn bản và bảng tính, dành cho hệ điều hành nguồn mở. Thực tế là có nhiều loại phần mềm như vậy và chúng hoạt động tốt. Chỉ ở một số lĩnh vực đặc thù, như thiết kế đồ họa, thì phần mềm độc quyền mới vượt trội hơn rõ rệt.'
  },
  {
    id: 'tr-u2-ve1',
    unit: 2,
    dir: 'vi-en',
    source: 'Unit 2 - Việt → Anh (Câu 1)',
    prompt: 'Phòng IT có thể giúp liên lạc giữa các văn phòng và phòng ban của chúng ta ở các địa điểm khác nhau trở nên hiệu quả hơn.',
    hints: ['IT department: phòng IT', 'communication: sự liên lạc', 'departments: các phòng ban'],
    answer: 'The IT department can help make communication between our offices and departments in different locations more efficient.'
  },
  {
    id: 'tr-u2-ve2',
    unit: 2,
    dir: 'vi-en',
    source: 'Unit 2 - Việt → Anh (Câu 2)',
    prompt: 'Bước đầu tiên chúng ta nên làm là tìm hiểu xem liệu công nghệ có thể giúp giải quyết các vấn đề lớn này hay không.',
    hints: ['The first step: bước đầu tiên', 'find out whether: tìm hiểu xem liệu... hay không'],
    answer: 'The first step we should take is to find out whether technology can help solve these major problems.'
  },
  {
    id: 'tr-u2-ve3',
    unit: 2,
    dir: 'vi-en',
    source: 'Unit 2 - Việt → Anh (Câu 3)',
    prompt: 'Nguyên nhân chính của sự sụt giảm kinh doanh Internet là khách hàng không thích sử dụng hệ thống mua sắm trực tuyến hiện tại.',
    hints: ['main reason for: nguyên nhân chính của', 'decline in internet business: sụt giảm kinh doanh Internet', 'online shopping system: hệ thống mua sắm trực tuyến'],
    answer: 'The main reason for the decline in internet business is that customers do not like using the current online shopping system.'
  },
  {
    id: 'tr-u2-ve4',
    unit: 2,
    dir: 'vi-en',
    source: 'Unit 2 - Việt → Anh (Câu 4)',
    prompt: 'Chúng ta cần một hệ thống dễ sử dụng hơn để khách hàng không từ bỏ trước khi họ kết thúc giao dịch.',
    hints: ['easier-to-use system: hệ thống dễ sử dụng hơn', 'give up: từ bỏ', 'complete/finish the transaction: kết thúc giao dịch'],
    answer: 'We need an easier-to-use system so that customers do not give up before they finish the transaction.'
  },
  {
    id: 'tr-u2-ve5',
    unit: 2,
    dir: 'vi-en',
    source: 'Unit 2 - Việt → Anh (Câu 5)',
    prompt: 'Nếu không có thiết bị điều khiển đa điểm (MCU) thì hội nghị trực tuyến chỉ có thể diễn ra ở hai địa điểm.',
    hints: ['Without a Multipoint Control Unit (MCU): nếu không có MCU', 'videoconferencing: hội nghị trực tuyến', 'take place: diễn ra'],
    answer: 'Without a Multipoint Control Unit (MCU), videoconferencing can only take place between two locations.'
  }
);
