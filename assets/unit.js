/* Psychology 2e study guide: shared behaviour (theme toggle, return to top, scroll spy, quizzes). */
/* Language: <html lang> picks the interface text; English is the default and the fallback.
   To add a language, add its strings here and give the page lang="xx". */
var PSY_I18N = {
  vi: {
    'theme.toLight': 'Chuyển sang chế độ sáng', 'theme.toDark': 'Chuyển sang chế độ tối',
    'theme.light': 'Chế độ sáng', 'theme.dark': 'Chế độ tối',
    'quiz.score': 'Điểm: {r} / {a} câu đã trả lời (trên tổng {n})',
    'quiz.ok': 'Đúng.', 'quiz.no': 'Chưa đúng.',
    'kt.all': 'Tất cả các mục',
    'pn.note': 'Kiểu gen: {list}. Mỗi ô là một tổ hợp có khả năng như nhau (25%).',
    'debt.hrs': 'giờ', 'debt.valuetext': '{h} giờ mỗi đêm',
    'debt.rec': 'Khuyến nghị', 'debt.may': 'Có thể phù hợp', 'debt.no': 'Không khuyến nghị',
    'debt.short': 'Mỗi đêm thiếu {s} giờ so với mức thấp nhất của khoảng khuyến nghị {lo}–{hi} giờ. Đêm này qua đêm khác, phần thiếu hụt tích lũy thành nợ ngủ.',
    'debt.over': 'Không thiếu hụt, dù mức này nhiều hơn khoảng khuyến nghị {lo}–{hi} giờ.',
    'debt.ok': 'Không thiếu hụt: mức này nằm trong khoảng khuyến nghị {lo}–{hi} giờ.',
    'eeg.spindle': 'thoi ngủ', 'eeg.kcomplex': 'phức hợp K', 'eeg.alpha': 'alpha', 'eeg.theta': '→ theta',
    'hyp.W': 'Thức', 'hyp.R': 'Giấc ngủ REM', 'hyp.1': 'NREM giai đoạn 1', 'hyp.2': 'NREM giai đoạn 2', 'hyp.3': 'NREM giai đoạn 3 (sóng chậm)',
    'hyp.at': '<b>{h} giờ {m} phút</b> vào đêm: {stage}.',
    /* Unit 5 */
    'u5.locale': 'vi-VN',
    'col.violet': 'Tím', 'col.blue': 'Lam', 'col.bluegreen': 'Lam lục', 'col.green': 'Lục', 'col.yellowgreen': 'Vàng lục',
    'col.yellow': 'Vàng', 'col.orange': 'Cam', 'col.red': 'Đỏ',
    'ch.step': '<b>Bước {i} trên {n}:</b> ', 'ch.play': 'Phát', 'ch.pause': 'Tạm dừng',
    'ib.up': 'Hết giờ',
    'ib.ask': '<b>Bạn đếm được bao nhiêu lần nảy?</b> Trước khi kiểm tra, hãy trả lời thêm một câu hỏi:',
    'ib.again': 'Chạy lại',
    'ib.saw': '<b>Bạn đã nhận ra.</b> ', 'ib.missed': '<b>Bạn đã bỏ lỡ, như nhiều người khác.</b> ',
    'ib.result': 'Một dấu thập đỏ đã lướt qua giữa màn hình trong khoảng năm giây. Các hình trắng đã nảy khoảng {b} lần. Trong nghiên cứu của Most và cộng sự, khoảng một phần ba người tham gia đang đếm đã không nhận ra dấu thập.',
    'ib.go': '<b>Đếm mỗi lần một hình trắng nảy khỏi cạnh.</b> Bỏ qua các hình đen.',
    'wx.small': 'Nhỏ', 'wx.medium': 'Vừa', 'wx.large': 'Lớn', 'wx.short': 'Ngắn', 'wx.long': 'Dài',
    'wx.fit': '<b>{w} sóng</b> vừa ngang khung. ',
    'wx.hi': 'Bước sóng ngắn, nên mỗi giây có nhiều sóng đi qua một điểm hơn: <b>tần số cao</b>.',
    'wx.mid': 'Bước sóng ở giữa cho <b>tần số ở mức giữa</b>.',
    'wx.lo': 'Bước sóng dài, nên mỗi giây có ít sóng đi qua một điểm hơn: <b>tần số thấp</b>.',
    'lx.low': 'Thấp', 'lx.medium': 'Vừa', 'lx.high': 'Cao',
    'lx.dim': 'mờ', 'lx.mod': 'sáng vừa', 'lx.bright': 'sáng',
    'lx.short': 'bước sóng ngắn hơn', 'lx.mid': 'bước sóng ở giữa', 'lx.long': 'bước sóng dài hơn',
    'tn.soft': 'Nhỏ', 'tn.medium': 'Vừa', 'tn.loud': 'To hơn',
    'tn.low': '<b>Tần số thấp:</b> nghe thành âm trầm.',
    'tn.mid': '<b>Tần số ở giữa:</b> cao độ trung bình, nơi thính giác nhạy nhất.',
    'tn.high': '<b>Tần số cao:</b> nghe thành âm cao.',
    'tn.vhigh': '<b>Tần số rất cao:</b> gần giới hạn trên của dải nghe ở người; một số người nghe và nhiều loa không tái tạo được.',
    'tn.play': ' Phát âm', 'tn.stop': ' Dừng', 'tn.noaudio': 'Trình duyệt này không phát được âm thanh.',
    'af.look': 'Nhìn ngay',
    'af.what': '<b>Bạn thấy gì?</b> Giữ mắt ở đúng chỗ cũ. <button type="button" class="btn af-show">Xem đáp án</button>',
    'af.answer': '<b>Dư ảnh dự kiến:</b> chỗ màu lục sẽ thành một mảng đỏ nhạt; chỗ màu vàng thành một đĩa xanh lam nhạt; và chỗ vòng đen thành một vòng sáng. Mỗi màu được thay bằng màu đối lập của nó (lục – đỏ, vàng – lam, đen – trắng).',
    'af.stare': 'Nhìn chằm chằm vào chấm trắng nhỏ ở giữa và giữ mắt yên.',
    'af.reset': 'Bấm Bắt đầu, rồi nhìn chằm chằm vào chấm trắng cho đến khi hết giờ.',
    'bm.rateyes': 'Tốc độ phóng điện: góp phần mã hóa', 'bm.rateno': 'Tốc độ phóng điện: quá nhanh để theo kịp',
    'bm.place': 'Vị trí: mã hóa được',
    'bm.base': 'gần <b>đáy</b>', 'bm.middle': 'ở <b>giữa</b>', 'bm.tip': 'gần <b>đỉnh</b>',
    'bm.read': 'Phản ứng mạnh nhất {where} của màng đáy. ',
    'bm.both': 'Tới khoảng 4.000 Hz, cả tốc độ điện thế hoạt động lẫn vị trí kích hoạt đều góp phần vào cao độ.',
    'bm.placeonly': 'Trên khoảng 4.000 Hz, cao độ chỉ có thể được mã hóa theo vị trí.',
    'phi.slow': '<b>Chậm:</b> phần lớn mọi người thấy hai ngọn đèn riêng biệt sáng lần lượt.',
    'phi.mid': '<b>Tốc độ vừa:</b> ánh sáng bắt đầu có vẻ nhảy qua khoảng trống.',
    'phi.fast': '<b>Nhanh:</b> nhiều người lúc này thấy một ngọn đèn duy nhất chuyển động qua lại, dù không có gì di chuyển.',
    'px.block': 'Cách đều nhau: bạn thấy <b>một khối</b> chấm.', 'px.pair': 'Các cột bắt đầu ghép thành cặp.',
    'px.cols': 'Các cặp cột nằm sát nhau: bạn thấy <b>ba cột</b>.',
    's2p.names': ['Năng lượng kích thích', 'Thụ thể cảm giác', 'Sự chuyển đổi', 'Điện thế hoạt động', 'Não'],
    's2p.vision': ['Ánh sáng từ môi trường đi vào mắt.',
      'Các tế bào cảm quang trong võng mạc, tế bào que và tế bào nón, phát hiện ánh sáng. Việc thụ thể phát hiện kích thích là <b>cảm giác</b>.',
      'Ánh sáng gây biến đổi hóa học trong tế bào cảm quang, biến năng lượng của nó thành điện thế hoạt động. Việc biến đổi này là <b>sự chuyển đổi</b>.',
      'Điện thế hoạt động đi dọc dây thần kinh thị giác lên não.',
      'Thùy chẩm tổ chức và diễn giải các tín hiệu, và bạn nhìn thấy một cách có ý thức. Đó là <b>tri giác</b>.'],
    's2p.hearing': ['Sóng âm đi vào ống tai và làm màng nhĩ cùng chuỗi xương con rung lên.',
      'Dịch chuyển động trong ốc tai kích thích các tế bào lông trên màng đáy. Việc thụ thể phát hiện kích thích là <b>cảm giác</b>.',
      'Việc kích hoạt tế bào lông mang tính cơ học: tế bào lông được kích hoạt tạo ra xung thần kinh. Việc biến đổi này là <b>sự chuyển đổi</b>.',
      'Xung thần kinh đi dọc dây thần kinh thính giác, qua gò dưới và đồi thị.',
      'Vỏ não thính giác ở thùy thái dương xử lý chúng, và bạn nghe thấy một âm thanh có ý nghĩa. Đó là <b>tri giác</b>.'],
    's2p.smell': ['Phân tử mùi trong không khí tới lớp màng nhầy ở đỉnh mũi và tan trong chất nhầy.',
      'Các phân tử gắn vào thụ thể trên phần kéo dài dạng lông của tế bào thụ cảm khứu giác. Việc thụ thể phát hiện kích thích là <b>cảm giác</b>.',
      'Sự gắn kết gây biến đổi hóa học trong tế bào, tạo ra tín hiệu thần kinh. Việc biến đổi này là <b>sự chuyển đổi</b>.',
      'Tín hiệu đi tới hành khứu, ở đầu thùy trán, nơi các dây thần kinh khứu giác bắt đầu.',
      'Từ hành khứu, thông tin tới hệ viền và vỏ não khứu giác sơ cấp, và bạn nhận ra mùi. Đó là <b>tri giác</b>.'],
    's2p.touch': ['Áp lực, rung hoặc căng giãn tác động lên da.',
      'Các thụ thể ở da phản ứng: tiểu thể Meissner và Pacini với áp lực và rung, đĩa Merkel với chạm nhẹ, tiểu thể Ruffini với căng giãn. Việc thụ thể phát hiện kích thích là <b>cảm giác</b>.',
      'Thụ thể biến năng lượng cơ học thành điện thế hoạt động. Việc biến đổi này là <b>sự chuyển đổi</b>.',
      'Tín hiệu đi lên tủy sống tới hành não và đồi thị.',
      'Vỏ não cảm giác thân thể, ở thùy đỉnh, xử lý chúng, và bạn cảm thấy cái chạm. Đó là <b>tri giác</b>.'],
    /* Unit 6 */
    "u6.hide": "Ẩn đáp án",
    "u6.show": "Hiện đáp án",
    "u6.strong": "Mạnh",
    "u6.none": "Không",
    "u6.crs": "Độ mạnh của CR",
    "u6.trials": "Lượt thử →",
    "u6.ph.acq": "Thu nhận (CS + UCS)",
    "u6.ph.ext": "Dập tắt (chỉ CS)",
    "u6.ph.rest": "Nghỉ",
    "u6.ph.rec": "Phục hồi tự phát",
    "u6.trial": "{ph}: lượt thử {n}",
    "u6.n.acq": ["Thu nhận (CS + UCS)", "Thu nhận", "TN"],
    "u6.n.ext": ["Dập tắt (chỉ CS)", "Dập tắt", "DT"],
    "u6.n.rec": ["Phục hồi tự phát", "Phục hồi", "PH"],
    "u6.n.rest": ["Nghỉ", "Nghỉ", ""],
    "u6.say.ready": "<b>Sẵn sàng.</b> Ghép âm thanh với thức ăn vài lần, rồi thử chỉ phát âm thanh, rồi cho nghỉ.",
    "u6.say.demo": "<b>Đường cong kinh điển:</b> CR tăng lên qua các lần ghép (thu nhận), giảm dần khi chỉ có âm thanh (dập tắt), rồi quay lại một phần sau thời gian nghỉ (phục hồi tự phát) trước khi lại giảm dần.",
    "u6.say.rest": "<b>Nghỉ.</b> Không có lượt thử nào. Pavlov cho những con chó nghỉ vài giờ sau giai đoạn dập tắt. Giờ hãy chỉ phát âm thanh và quan sát phản ứng.",
    "u6.say.pair": "<b>Âm thanh + thức ăn:</b> mỗi lần ghép làm CR mạnh lên, lúc đầu tăng nhanh, sau đó tăng từng chút một. Đây là thu nhận.",
    "u6.say.rec": "<b>Phục hồi tự phát:</b> sau thời gian nghỉ, chỉ riêng âm thanh đã gợi lại một phần phản ứng đã bị dập tắt. Tiếp tục chỉ phát âm thanh, phản ứng sẽ lại giảm dần.",
    "u6.say.alone": "<b>Chỉ âm thanh:</b> không có UCS, CR yếu dần qua từng lượt thử. Đây là dập tắt.",
    "u6.say.full": " Biểu đồ đã đầy; bấm Xóa để bắt đầu lại.",
    "u6.g.likely": "Dễ xảy ra",
    "u6.g.unlikely": "Khó xảy ra",
    "u6.g.y": "Tiger chạy đến",
    "u6.g.far": "Âm thanh rất khác",
    "u6.g.same": "Giống hệt máy mở hộp",
    "u6.g.x": "Mức độ giống kích thích có điều kiện →",
    "u6.g.cs": "Máy mở hộp (CS)",
    "u6.g.mixer": "Máy đánh trứng",
    "u6.o.self": "Chính máy mở hộp",
    "u6.o.vsim": "Rất giống",
    "u6.o.sim": "Khá giống",
    "u6.o.diff": "Rất khác",
    "u6.l.vl": "rất có thể sẽ",
    "u6.l.fl": "khá có thể sẽ",
    "u6.l.ul": "ít có khả năng",
    "u6.l.vul": "gần như không",
    "u6.g.gen": "<b>Khái quát hóa:</b> phản ứng lan sang những âm thanh tương tự. Với âm thanh này, Tiger <b>{lik}</b> chạy đến.",
    "u6.g.disc": "<b>Phân biệt:</b> chỉ tiếng máy mở hộp mới được theo sau bởi thức ăn, nên phản ứng thu hẹp lại vào nó. Với âm thanh này, Tiger <b>{lik}</b> chạy đến.",
    "u6.s.fi": "Khoảng cố định",
    "u6.s.fi.p": "Tốc độ vừa phải, có những quãng dừng đáng kể sau mỗi lần củng cố (dạng “vỏ sò”)",
    "u6.s.fi.e": "Thuốc giảm đau mỗi giờ một liều của June",
    "u6.s.fi.x": "Năng suất thấp nhất; dễ dập tắt nhất",
    "u6.s.vi": "Khoảng biến đổi",
    "u6.s.vi.p": "Tốc độ vừa phải nhưng đều đặn",
    "u6.s.vi.e": "Kiểm tra mạng xã hội; những đợt kiểm tra bất ngờ ở nhà hàng của Manuel",
    "u6.s.vi.x": "Có thể xảy ra nhanh khi ngừng củng cố",
    "u6.s.fr": "Tỉ lệ cố định",
    "u6.s.fr.p": "Tốc độ cao, có quãng dừng ngắn sau mỗi lần củng cố",
    "u6.s.fr.e": "Làm khoán theo sản phẩm; tiền hoa hồng của Carla",
    "u6.s.fr.x": "Có thể xảy ra nhanh khi ngừng củng cố",
    "u6.s.vr": "Tỉ lệ biến đổi",
    "u6.s.vr.p": "Tốc độ cao và đều đặn, hầu như không có quãng dừng",
    "u6.s.vr.e": "Cờ bạc; máy đánh bạc của Sarah",
    "u6.s.vr.x": "Năng suất cao nhất; khó dập tắt nhất",
    "u6.and": " và ",
    "u6.time": "Thời gian (phút)",
    "u6.cum": "Số phản ứng tích lũy",
    "u6.min": " phút",
    "u6.v.fi": "Quãng thời gian đều nhau → khoảng cố định",
    "u6.v.vi": "Quãng thời gian không đều → khoảng biến đổi",
    "u6.v.fr": "Quãng phản ứng đều nhau → tỉ lệ cố định",
    "u6.v.vr": "Quãng phản ứng không đều → tỉ lệ biến đổi",
    "u6.rf": "Củng cố",
    "u6.proj.i": "Chiếu lên trục thời gian, trục mà lịch khoảng đếm",
    "u6.proj.r": "Chiếu lên trục phản ứng, trục mà lịch tỉ lệ đếm",
    "u6.m.fi": "Củng cố sau {t} phút: luôn <b>cách nhau 5 phút</b>. Phản ứng sớm chẳng được gì, nên có một quãng dừng đáng kể sau mỗi lần củng cố.",
    "u6.m.vi": "Củng cố sau {t} phút: các quãng <b>{g} phút</b>. Lần tiếp theo có thể đến bất cứ lúc nào, nên phản ứng vừa phải và đều đặn.",
    "u6.m.fr": "Củng cố sau <b>mỗi {n} phản ứng</b>. Phản ứng nhanh, có quãng dừng ngắn sau mỗi lần củng cố.",
    "u6.m.vr": "Củng cố sau các quãng <b>{g}…</b> phản ứng (trung bình khoảng {avg}). Lần thắng tiếp theo không bao giờ đoán trước được, nên phản ứng cao và đều đặn.",
    "u6.i.pat": "Kiểu phản ứng",
    "u6.i.ex": "Ví dụ",
    "u6.i.ext": "Dập tắt",
    "u6.t.session": "Buổi",
    "u6.t.y": "Thời gian đến đích",
    "u6.t.slow": "Chậm",
    "u6.t.fast": "Nhanh",
    "u6.t.rew": "Được thưởng",
    "u6.t.rew2": "từ đầu",
    "u6.t.food": "Thêm thức ăn vào hộp đích",
    "u6.t.unrew2": "không thưởng",
    "u6.t.unrewA": "Lúc đầu",
    "u6.t.unrew": "Không được thưởng",
    "u6.t.on": "<b>Thức ăn xuất hiện:</b> ngay khi những con chuột không được thưởng có lý do để đến đích, chúng chạy qua mê cung nhanh như những con được thưởng từ đầu. Suốt thời gian đó chúng đã học bố cục, một <b>bản đồ nhận thức</b>.",
    "u6.t.off": "<b>Buổi 1–10:</b> không có phần thưởng, những con chuột không được thưởng hầu như không có dấu hiệu học được mê cung. Nếu chỉ xét theo hành vi, bạn có thể nghĩ chúng chẳng học được gì.",
    /* Unit 7 */
    "u7.clock24": "1",
    "u7.none": "không có",
    "u7.min": "{b} phút",
    "u7.leave0": "Đi mà không có thời gian dự phòng: chỉ cần kẹt xe trên I-95 là bạn sẽ đến muộn.",
    "u7.leave": "Đi sớm hơn {b} phút để bù cho kẹt xe quanh Washington, D.C.",
    "u7.timer": "Thời gian: <b>{t}</b>",
    "u7.solvedIn": "<b>Đã giải xong trong {t}.</b>",
    "u7.solved": "<b>Đã giải xong.</b>",
    "u7.solvedTail": " Mỗi hàng, mỗi cột và mỗi ô đều có tổng bằng 10.",
    "u7.wrong": "<b>{w} ô sai</b>, {e} ô còn trống. Mỗi chữ số từ 1 đến 4 xuất hiện đúng một lần trong mỗi hàng, mỗi cột và mỗi ô in đậm.",
    "u7.shown": "Đã hiện lời giải (Hình 7.11 của OpenStax).",
    "u7.timerStart": "Đồng hồ bắt đầu chạy khi bạn điền chữ số đầu tiên.",
    "u7.avgRange": "Khoảng trung bình 85–115 · khoảng 68%",
    "u7.mean": "trung bình",
    "u7.sd": "ĐLC",
    "u7.b1": "Thấp hơn trung bình hơn hai độ lệch chuẩn. IQ khoảng 70 trở xuống là một trong ba tiêu chí của <strong>khuyết tật trí tuệ</strong>, cùng với suy giảm đáng kể về chức năng thích ứng và khởi phát trước 18 tuổi. Chỉ khoảng 2,2% số người có điểm dưới 70.",
    "u7.b2": "Thấp hơn trung bình từ một đến hai độ lệch chuẩn: dưới khoảng trung bình.",
    "u7.b3": "Trong phạm vi một độ lệch chuẩn quanh trung bình: <strong>khoảng trung bình</strong>, nơi khoảng 68% số người đạt điểm.",
    "u7.b4": "Cao hơn trung bình từ một đến hai độ lệch chuẩn: trên khoảng trung bình.",
    "u7.b5": "Cao hơn trung bình từ hai độ lệch chuẩn trở lên: nhóm <strong>vượt trội</strong> (khoảng 2% số người). Nhà trường có thể dùng mốc 130 trở lên để xếp học sinh vào diện năng khiếu, và Mensa nhận những người thuộc nhóm 2% cao nhất.",
    "u7.sentence": "Con chó chạy về nhà rất nhanh.",
    /* Unit 8 */
    "u8.press": "Bấm Bắt đầu",
    "u8.ready": "Sẵn sàng?",
    "u8.recall": "Nhớ lại",
    "u8.stopped": "Đã dừng",
    "u8.start": "Bắt đầu",
    "u8.again": "Bắt đầu lại",
    "u8.retry": "Làm lại",
    "u8.intro": "Các dãy dài từ 4 đến 9 chữ số. Mỗi dãy hiện khoảng một giây cho mỗi chữ số.",
    "u8.digits": "{n} chữ số",
    "u8.none": "chưa có",
    "u8.stopMsg": "<b>Đã dừng.</b> Dãy dài nhất nhớ đúng: {best}.",
    "u8.ok": "<b>Đúng.</b> ",
    "u8.no": "<b>Chưa đúng</b>, dãy số đã hiện ở trên. ",
    "u8.next": "Tiếp theo: {n} chữ số.",
    "u8.done": "<b>Xong.</b> Dãy dài nhất nhớ đúng: {best}. Con số 7 ± 2 của Miller dự đoán từ 5 đến 9; Cowan cho rằng dung lượng trí nhớ làm việc gần 4 ± 1 hơn.",
    "u8.n.peanut butter": "bơ đậu phộng", "u8.n.jelly": "mứt", "u8.n.picnic": "dã ngoại", "u8.n.plate": "cái đĩa",
    "u8.n.blanket": "tấm chăn", "u8.n.meal": "bữa ăn", "u8.n.nature": "thiên nhiên", "u8.n.flower": "hoa",
    "u8.n.petal": "cánh hoa", "u8.n.garden": "khu vườn", "u8.n.plants": "cây trồng",
    "u8.net.one": "<b>{k}</b> được kích hoạt hoàn toàn; {near} được kích hoạt một phần, nên lần sau sẽ dễ nhớ lại hơn.",
    "u8.net.many": "<b>{k}</b> được kích hoạt hoàn toàn; {near} được kích hoạt một phần, nên lần sau sẽ dễ nhớ lại hơn.",
    "u8.and": ", ",
    "u8.p0": "ngay sau khi học", "u8.p1": "20 phút", "u8.p2": "60 phút", "u8.p3": "9 giờ", "u8.p4": "24 giờ",
    "u8.p5": "48 giờ", "u8.p6": "6 ngày", "u8.p7": "31 ngày",
    "u8.ptLabel": "{t}: còn giữ khoảng {p}%",
    "u8.pt0": "<b>{t}</b>: còn giữ khoảng {p}%.",
    "u8.pt": "<b>{t}</b>: còn giữ khoảng {p}%, tức là đã quên khoảng {f}%.",
    /* Unit 9 */
    "u9.birth": "Lúc sinh", "u9.age1": "1 tuổi", "u9.age": "{a} tuổi",
    "u9.postformal": "{g} (giai đoạn hậu hình thức được đề xuất)",
    "u9.life.names": ["Tuổi sơ sinh", "Tuổi chập chững", "Đầu thời thơ ấu (mẫu giáo)", "Giữa và cuối thời thơ ấu", "Tuổi vị thành niên", "Giai đoạn chớm trưởng thành", "Đầu tuổi trưởng thành", "Trung niên", "Tuổi già"],
    "u9.life.notes": [
      "Trẻ sơ sinh nặng khoảng 7,5 pound (khoảng 3,4 kg); các phản xạ mất dần vào 4–5 tháng; cân nặng tăng gấp đôi lúc 6 tháng và gấp ba lúc 1 tuổi; có tính thường tồn của đối tượng vào khoảng 8 tháng; từ đầu tiên vào khoảng 12 tháng. Sự gắn bó là mốc xã hội quan trọng nhất.",
      "Ghép từ vào khoảng 18 tháng; nhận ra mình trong gương lúc 18 tháng; dùng 50–200 từ lúc 2 tuổi. Đến 2 tuổi, cân nặng đã gấp bốn lúc sinh và não bằng 55% kích thước não người trưởng thành.",
      "Thuyết tâm trí hình thành từ 3 đến 5 tuổi; vốn từ lên đến 1.000 từ lúc 3 tuổi. Thùy trán phát triển nhanh, và đến 6 tuổi não bằng khoảng 90% kích thước não người trưởng thành.",
      "Tư duy logic với thông tin cụ thể; hiểu quá khứ, hiện tại và tương lai; tuân theo luật chơi. Đợt tăng trưởng của bé gái bắt đầu lúc 8–9 tuổi. Khả năng tập trung chú ý còn hạn chế đến khoảng 11 tuổi.",
      "Dậy thì: hành kinh lần đầu vào khoảng 12–13 tuổi, xuất tinh lần đầu vào khoảng 13–14 tuổi. Tư duy thao tác hình thức; sự đồng cảm nhận thức tăng lên (nữ ≈13, nam ≈15 tuổi). Thùy trán vẫn đang trưởng thành.",
      "Từ 18 tuổi đến giữa độ tuổi 20: một khoảng lưng chừng để khám phá bản sắc, tập trung vào công việc và tình yêu. Giai đoạn này chồng lên đầu tuổi trưởng thành, mà chương tính từ khoảng 20 tuổi.",
      "Khả năng thể chất đạt đỉnh (sức mạnh, thời gian phản ứng, giác quan, tim mạch). Khả năng nhận thức giữ ổn định suốt đầu và giữa tuổi trưởng thành.",
      "Suy giảm thể chất dần dần: độ đàn hồi của da, thị lực và khả năng sinh sản giảm; mãn kinh vào khoảng 50 tuổi. Trí tuệ kết tinh giữ ổn định hoặc tăng.",
      "Thời gian phản ứng, sức mạnh và các giác quan suy giảm; trí tuệ linh hoạt chậm lại. Ít bạn bè hơn nhưng vẫn thân như trước hoặc thân hơn (thuyết chọn lọc cảm xúc xã hội)."
    ],
    "u9.erik": ["Tin tưởng và nghi ngờ", "Tự chủ và xấu hổ/hoài nghi", "Chủ động và tội lỗi", "Cần cù và tự ti", "Bản sắc và mơ hồ vai trò", "Gắn bó thân mật và cô lập", "Cống hiến và trì trệ", "Toàn vẹn và tuyệt vọng"],
    "u9.piag": ["Cảm giác – vận động", "Tiền thao tác", "Thao tác cụ thể", "Thao tác hình thức"],
    "u9.wk1": " · tuần 1–2", "u9.wk2": " · tuần 3–8", "u9.wk3": " · tuần 9–40",
    "u9.pre": [
      ["Giai đoạn mầm", "Thụ thai: một tinh trùng thụ tinh cho một trứng, tạo thành hợp tử đơn bào. Cấu trúc di truyền và giới tính được xác định. Hợp tử phân chia bằng nguyên phân: khoảng 100 tế bào sau 5 ngày."],
      ["Giai đoạn mầm", "Các tế bào tiếp tục phân chia và biệt hóa. Chưa đến một nửa số hợp tử sống sót qua hai tuần đầu. Sau khoảng 7–10 ngày (≈150 tế bào), khối tế bào di chuyển xuống ống dẫn trứng về phía tử cung."],
      ["Giai đoạn phôi", "Đã bám vào niêm mạc tử cung, cơ thể lúc này là phôi. Nhau thai hình thành; đầu, ngực và bụng thành hình; tim bắt đầu đập; ống thần kinh tạo thành não và tủy sống."],
      ["Giai đoạn thai", "Vào khoảng 9 tuần, phôi trở thành thai nhi, to cỡ hạt đậu tây, và “cái đuôi” biến mất. Từ tuần 9 đến 12, các cơ quan sinh dục bắt đầu biệt hóa."],
      ["Giai đoạn thai", "Tuần 12: các cơ quan sinh dục biệt hóa (nhãn trong Hình 9.8)."],
      ["Giai đoạn thai", "Tuần 16: dài khoảng 4,5 inch (khoảng 11,4 cm); ngón tay, ngón chân phát triển đầy đủ; có thể thấy vân tay. Não gần như tăng gấp đôi kích thước từ tuần 16 đến tuần 28."],
      ["Giai đoạn thai", "Tuần 20: thính giác bắt đầu hoạt động (nhãn trong Hình 9.8)."],
      ["Giai đoạn thai", "Tuần 24 (tháng thứ sáu): nặng đến 1,4 pound (khoảng 0,64 kg); phản ứng với âm thanh; phổi bắt đầu phát triển. Các cơ quan đã hình thành đủ để một em bé sinh non có cơ hội sống sót."],
      ["Giai đoạn thai", "Tuần 28: não phát triển nhanh (nhãn trong Hình 9.8)."],
      ["Giai đoạn thai", "Tuần 32: xương phát triển đầy đủ (nhãn trong Hình 9.8)."],
      ["Giai đoạn thai", "Tuần 36: gần sẵn sàng chào đời, nặng khoảng 6 pound (khoảng 2,7 kg) và dài 18,5 inch (khoảng 47 cm); cơ bắp phát triển đầy đủ."],
      ["Giai đoạn thai", "Tuần 37: mọi hệ cơ quan đã phát triển đủ để sống ngoài tử cung mà không gặp nhiều rủi ro của sinh non. Thai nhi tiếp tục tăng cân và chiều dài."],
      ["Giai đoạn thai", "Tuần 40: phát triển đủ tháng. Gần như không còn chỗ để cử động, và sắp chào đời."]
    ],
    /* Unit 10 */
    "u10.locale": "vi-VN",
    "u10.ar.low": "<b>Kích hoạt quá thấp:</b> chán nản hoặc thờ ơ, nên kết quả thực hiện thấp. Ta đi tìm sự kích thích.",
    "u10.ar.opt": "<b>Gần mức tối ưu:</b> kích hoạt vừa phải, kết quả thực hiện tốt nhất.",
    "u10.ar.high": "<b>Kích hoạt quá cao:</b> lo âu cao, nên kết quả thực hiện giảm. Ta tìm cách giảm bớt mức kích hoạt.",
    "u10.yd.cross": "<b>Tại đây hai đường cắt nhau:</b> cả hai nhiệm vụ được thực hiện tốt gần như nhau.",
    "u10.yd.easy": "<b>Mức kích hoạt cao hơn:</b> lúc này nhiệm vụ dễ được thực hiện tốt hơn nhiệm vụ khó.",
    "u10.yd.hard": "<b>Mức kích hoạt thấp hơn:</b> ở mức này nhiệm vụ khó được thực hiện tốt hơn so với khi mức kích hoạt cao.",
    "u10.bmi.u": "Thiếu cân", "u10.bmi.n": "Cân nặng khỏe mạnh", "u10.bmi.o": "Thừa cân",
    "u10.bmi.ob": "Béo phì", "u10.bmi.so": "Béo phì nặng"
  }
};
function psyT(key, en, vars) {
  var lang = (document.documentElement.getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
  var s = (PSY_I18N[lang] && PSY_I18N[lang][key]) || en;
  if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; });
  return s;
}

(function () {
  var root = document.documentElement;
  var KEY = 'psych2e-theme';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Light / dark toggle */
  function currentTheme() {
    var t = root.getAttribute('data-theme');
    if (t) return t;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  var themeBtn = document.getElementById('themeToggle');
  function paintToggle() {
    if (!themeBtn) return;
    var dark = currentTheme() === 'dark';
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeBtn.title = dark ? psyT('theme.toLight', 'Switch to light mode') : psyT('theme.toDark', 'Switch to dark mode');
    var lbl = themeBtn.querySelector('.lbl');
    if (lbl) lbl.textContent = dark ? psyT('theme.light', 'Light mode') : psyT('theme.dark', 'Dark mode');
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paintToggle();
    });
  }
  paintToggle();

  /* Return to top */
  var topBtn = document.getElementById('toTop');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* Scroll spy for the Contents bar */
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc ol a[href^="#"]'));
  var targets = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var active = null, openPart = null;
  var tocBox = document.querySelector('.toc');
  var strip = tocBox ? tocBox.querySelector(':scope > ol') : null;
  /* nested contents: only the part being read is expanded */
  var hasParts = !!document.querySelector('.toc .toc-part');
  if (hasParts) tocBox.classList.add('js-toc');
  function openFor(link) {
    var part = link.closest('.toc-part');
    if (!part || part === openPart) return;
    if (openPart) { openPart.classList.remove('open'); openPart.firstElementChild.classList.remove('part-active'); }
    openPart = part;
    part.classList.add('open');
    part.firstElementChild.classList.add('part-active');
    root.setAttribute('data-part', part.firstElementChild.getAttribute('href').slice(1));
    window.dispatchEvent(new Event('partchange'));
  }
  /* Sticky ribbon: publish its height so the contents bar and anchor jumps sit below it */
  var headEl = document.querySelector('.site-head'), headH = 0;
  function measureHead() {
    if (!headEl) return;
    headH = Math.round(headEl.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--head-h', headH + 'px');
  }
  measureHead();
  if (headEl && window.ResizeObserver) new ResizeObserver(measureHead).observe(headEl);
  else window.addEventListener('resize', measureHead);

  function spy() {
    if (!links.length) return;
    var offset = (window.innerWidth < 900 ? 96 : 48) + headH;
    var idx = 0;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i] && targets[i].getBoundingClientRect().top - offset <= 0) idx = i;
    }
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) idx = links.length - 1;
    var link = links[idx];
    if (link === active) return;
    if (active) { active.classList.remove('active'); active.removeAttribute('aria-current'); }
    active = link;
    active.classList.add('active');
    active.setAttribute('aria-current', 'location');
    if (hasParts) openFor(active);
    var list = hasParts ? strip : active.closest('ol');
    if (list && list.scrollWidth > list.clientWidth + 2) {
      /* phone strip: slide the active chip into view */
      var left = active.offsetLeft - 12;
      list.scrollTo({ left: left, behavior: reduce ? 'auto' : 'smooth' });
    } else if (tocBox && tocBox.scrollHeight > tocBox.clientHeight + 2) {
      /* tall rail: keep the active link visible inside the rail */
      var r = active.getBoundingClientRect(), b = tocBox.getBoundingClientRect();
      if (r.top < b.top + 30 || r.bottom > b.bottom - 30) {
        tocBox.scrollTop += (r.top - b.top) - b.height / 3;
      }
    }
  }

  var ticking = false;
  function onScroll() {
    if (topBtn) topBtn.hidden = window.scrollY < 400;
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(function () { spy(); ticking = false; });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  spy();

  /* Quizzes */
  Array.prototype.forEach.call(document.querySelectorAll('.quiz'), function (quiz) {
    var qs = Array.prototype.slice.call(quiz.querySelectorAll('.q'));
    var scoreEl = quiz.querySelector('.score');
    var right = 0, answered = 0;
    function paintScore() {
      if (scoreEl) scoreEl.textContent = psyT('quiz.score', 'Score: {r} / {a} answered (of {n})', { r: right, a: answered, n: qs.length });
    }
    qs.forEach(function (q) {
      var ans = q.getAttribute('data-answer');
      var why = q.querySelector('.q-why');
      var btns = Array.prototype.slice.call(q.querySelectorAll('.opts button'));
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (q.classList.contains('done')) return;
          q.classList.add('done');
          answered++;
          var ok = b.getAttribute('data-k') === ans;
          if (ok) right++;
          btns.forEach(function (x) {
            x.disabled = true;
            if (x.getAttribute('data-k') === ans) x.classList.add('correct');
          });
          if (!ok) b.classList.add('wrong');
          if (why) {
            why.innerHTML = (ok ? '<b class="ok">' + psyT('quiz.ok', 'Correct.') + '</b> ' : '<b class="no">' + psyT('quiz.no', 'Not quite.') + '</b> ') + why.getAttribute('data-why');
            why.hidden = false;
          }
          paintScore();
        });
      });
    });
    var reset = quiz.querySelector('.quiz-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        right = 0; answered = 0;
        qs.forEach(function (q) {
          q.classList.remove('done');
          q.querySelectorAll('.opts button').forEach(function (x) {
            x.disabled = false; x.classList.remove('correct', 'wrong');
          });
          var why = q.querySelector('.q-why');
          if (why) { why.hidden = true; why.innerHTML = ''; }
        });
        paintScore();
      });
    }
    paintScore();
  });
})();

/* Floating key-term widget (bottom right) */
(function () {
  var box = document.getElementById('ktWidget');
  if (!box) return;
  var panel = document.getElementById('ktPanel');
  var toggle = document.getElementById('ktToggle');
  var closeBtn = document.getElementById('ktClose');
  var scopeEl = document.getElementById('ktScope');
  var tabs = Array.prototype.slice.call(box.querySelectorAll('.ktw-tabs button'));
  var groups = Array.prototype.slice.call(box.querySelectorAll('.ktw-group'));
  var mode = 'current';

  function render() {
    var part = document.documentElement.getAttribute('data-part');
    var match = groups.filter(function (g) { return g.getAttribute('data-part') === part; })[0];
    var showAll = mode === 'all' || !match;
    groups.forEach(function (g) { g.hidden = !(showAll || g === match); });
    if (scopeEl && !box.hasAttribute('data-static')) scopeEl.textContent = showAll ? psyT('kt.all', 'All sections') : match.querySelector('.ktw-sec').textContent;
    box.classList.toggle('ktw-single', !showAll);
    tabs.forEach(function (t) { t.setAttribute('aria-pressed', t.getAttribute('data-scope') === mode ? 'true' : 'false'); });
  }
  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) render();
  }
  toggle.addEventListener('click', function () { setOpen(panel.hidden); });
  closeBtn.addEventListener('click', function () { setOpen(false); toggle.focus(); });
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { mode = t.getAttribute('data-scope'); render(); });
  });
  var more = box.querySelector('.ktw-more');
  if (more) more.addEventListener('click', function () { setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !box.contains(e.target)) setOpen(false);
  });
  window.addEventListener('partchange', function () { if (!panel.hidden) render(); });
  render();
})();

/* Interactive correlation explorer (.corr). Points are generated so their sample r matches the slider exactly. */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.corr'), function (box) {
    var svg = box.querySelector('svg');
    var dotsG = box.querySelector('.dots');
    var fit = box.querySelector('.fit');
    var range = box.querySelector('input[type=range]');
    var rOut = box.querySelector('.corr-r');
    var kindOut = box.querySelector('.corr-kind');
    var desc = box.querySelector('.corr-desc');
    var xLab = box.querySelector('.corr-x');
    var yLab = box.querySelector('.corr-y');
    var presets = Array.prototype.slice.call(box.querySelectorAll('.corr-presets button'));
    var defX = xLab ? xLab.textContent : '', defY = yLab ? yLab.textContent : '';
    var N = 48, X0 = 44, X1 = 304, Y0 = 222, Y1 = 22, LIM = 2.6;

    /* seeded random numbers so the cloud is the same on every visit */
    var s = 20260222;
    function rnd() { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    function gauss() { var u = 1 - rnd(), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function standardize(a) {
      var m = a.reduce(function (p, c) { return p + c; }, 0) / a.length;
      var sd = Math.sqrt(a.reduce(function (p, c) { return p + (c - m) * (c - m); }, 0) / a.length);
      return a.map(function (v) { return (v - m) / sd; });
    }
    var x = [], z = [];
    for (var i = 0; i < N; i++) { x.push(gauss()); z.push(gauss()); }
    x = standardize(x);
    z = standardize(z);
    /* remove the part of z that correlates with x, so x and e are exactly uncorrelated */
    var b = x.reduce(function (p, c, k) { return p + c * z[k]; }, 0) / N;
    var e = standardize(z.map(function (v, k) { return v - b * x[k]; }));

    var NS = 'http://www.w3.org/2000/svg';
    var dots = x.map(function () {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '4.2'); c.setAttribute('class', 'dot');
      dotsG.appendChild(c); return c;
    });
    function px(v) { v = Math.max(-LIM, Math.min(LIM, v)); return X0 + (v + LIM) / (2 * LIM) * (X1 - X0); }
    function py(v) { v = Math.max(-LIM, Math.min(LIM, v)); return Y0 - (v + LIM) / (2 * LIM) * (Y0 - Y1); }

    function draw(r) {
      var q = Math.sqrt(Math.max(0, 1 - r * r));
      dots.forEach(function (d, k) {
        var y = r * x[k] + q * e[k];
        d.style.transform = 'translate(' + px(x[k]).toFixed(1) + 'px,' + py(y).toFixed(1) + 'px)';
      });
      fit.setAttribute('x1', px(-LIM)); fit.setAttribute('y1', py(-LIM * r));
      fit.setAttribute('x2', px(LIM)); fit.setAttribute('y2', py(LIM * r));
      fit.style.opacity = Math.abs(r) < 0.05 ? 0 : 1;
      var sign = r > 0.0001 ? '+' : (r < -0.0001 ? '−' : '');
      rOut.textContent = 'r = ' + sign + Math.abs(r).toFixed(2);
      var kind, text;
      if (Math.abs(r) < 0.05) {
        kind = 'No correlation';
        text = 'The variables are unrelated: knowing one tells you nothing about the other.';
      } else if (r > 0) {
        kind = 'Positive correlation';
        text = 'The variables move in the same direction: as one increases, so does the other.';
      } else {
        kind = 'Negative correlation';
        text = 'The variables move in opposite directions: as one increases, the other decreases.';
      }
      if (Math.abs(r) >= 0.05) text += Math.abs(r) > 0.995 ? ' At ±1 every point sits on the line.' : ' The closer r is to ±1, the tighter the points hug the line.';
      kindOut.textContent = kind;
      desc.textContent = text;
      range.setAttribute('aria-valuetext', rOut.textContent + ', ' + kind.toLowerCase());
    }
    range.addEventListener('input', function () {
      presets.forEach(function (p) { p.setAttribute('aria-pressed', 'false'); });
      if (xLab) xLab.textContent = defX;
      if (yLab) yLab.textContent = defY;
      draw(parseFloat(range.value));
    });
    presets.forEach(function (p) {
      p.addEventListener('click', function () {
        presets.forEach(function (o) { o.setAttribute('aria-pressed', o === p ? 'true' : 'false'); });
        var r = parseFloat(p.getAttribute('data-r'));
        range.value = r;
        if (xLab) xLab.textContent = p.getAttribute('data-x');
        if (yLab) yLab.textContent = p.getAttribute('data-y');
        draw(r);
      });
    });
    var start = presets.filter(function (p) { return p.getAttribute('aria-pressed') === 'true'; })[0];
    if (start) start.click(); else draw(parseFloat(range.value));
  });
})();

/* ---- Unit 3 components ---- */
/* Punnett square explorer (.punnett) */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.punnett'), function (box) {
    var s1 = box.querySelector('.pn-p1'), s2 = box.querySelector('.pn-p2');
    var presets = Array.prototype.slice.call(box.querySelectorAll('.pn-presets button'));
    var table = box.querySelector('.pn-square');
    var res = box.querySelector('.pn-result');
    var note = box.querySelector('.pn-note');
    var cfg = {};
    function genos() { return [cfg.D + cfg.D, cfg.D + cfg.r, cfg.r + cfg.r]; }
    function pheno(g) { return g.indexOf(cfg.D) >= 0 ? cfg.dn : cfg.rn; }
    function fill(sel, val) {
      sel.innerHTML = '';
      genos().forEach(function (g) {
        var o = document.createElement('option');
        o.value = g; o.textContent = g + ' (' + pheno(g) + ')';
        sel.appendChild(o);
      });
      sel.value = val;
    }
    function draw() {
      var a = s1.value.split(''), b = s2.value.split('');
      var rows = '<tr><th></th><th scope="col">' + b[0] + '</th><th scope="col">' + b[1] + '</th></tr>';
      var counts = {}; var dom = 0;
      a.forEach(function (x) {
        rows += '<tr><th scope="row">' + x + '</th>';
        b.forEach(function (y) {
          var g = [x, y].sort(function (m, n) { return m === cfg.D ? -1 : n === cfg.D ? 1 : 0; }).join('');
          var isDom = g.indexOf(cfg.D) >= 0;
          if (isDom) dom++;
          counts[g] = (counts[g] || 0) + 1;
          rows += '<td class="' + (isDom ? 'dom' : 'rec') + '"><b>' + g + '</b><span>' + pheno(g) + '</span></td>';
        });
        rows += '</tr>';
      });
      table.innerHTML = rows;
      var pD = dom * 25, pR = 100 - pD;
      res.innerHTML =
        '<div class="row"><span>' + cfg.dn + '</span><span class="track"><span class="fill" style="--w:' + pD + '%"></span></span><span class="pct">' + pD + '%</span></div>' +
        '<div class="row rec"><span>' + cfg.rn + '</span><span class="track"><span class="fill" style="--w:' + pR + '%"></span></span><span class="pct">' + pR + '%</span></div>';
      var parts = Object.keys(counts).map(function (g) { return g + ' ' + counts[g] * 25 + '%'; });
      if (note) note.textContent = psyT('pn.note', 'Genotypes: {list}. Each box is one equally likely combination (25%).', { list: parts.join(', ') });
    }
    function load(p) {
      presets.forEach(function (o) { o.setAttribute('aria-pressed', o === p ? 'true' : 'false'); });
      cfg = { D: p.getAttribute('data-d'), r: p.getAttribute('data-r'), dn: p.getAttribute('data-dn'), rn: p.getAttribute('data-rn') };
      fill(s1, p.getAttribute('data-p1')); fill(s2, p.getAttribute('data-p2'));
      draw();
    }
    presets.forEach(function (p) { p.addEventListener('click', function () { load(p); }); });
    s1.addEventListener('change', draw); s2.addEventListener('change', draw);
    load(presets.filter(function (p) { return p.getAttribute('aria-pressed') === 'true'; })[0] || presets[0]);
  });
})();

/* Action potential explorer (.ap) */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('.ap'), function (box) {
    var path = box.querySelector('.curve');
    var probe = box.querySelector('.probe');
    var btns = Array.prototype.slice.call(box.querySelectorAll('.ap-phases button'));
    var infos = Array.prototype.slice.call(box.querySelectorAll('.ap-info'));
    var zones = Array.prototype.slice.call(box.querySelectorAll('.zone'));
    var fire = box.querySelector('.ap-fire');
    var total = path.getTotalLength();
    function pointAtX(x) {
      var lo = 0, hi = total;
      for (var i = 0; i < 30; i++) { var mid = (lo + hi) / 2; if (path.getPointAtLength(mid).x < x) lo = mid; else hi = mid; }
      return path.getPointAtLength(hi);
    }
    function place(p) { probe.setAttribute('cx', p.x.toFixed(1)); probe.setAttribute('cy', p.y.toFixed(1)); }
    function show(i, move) {
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
      infos.forEach(function (n, k) { n.hidden = k !== i; });
      var b = btns[i];
      zones.forEach(function (z) { z.classList.toggle('on', z.getAttribute('data-i') === String(i)); });
      if (move !== false) place(pointAtX(parseFloat(b.getAttribute('data-x'))));
    }
    var raf = null;
    btns.forEach(function (b, k) { b.addEventListener('click', function () { if (raf) cancelAnimationFrame(raf); raf = null; show(k); }); });
    if (fire) fire.addEventListener('click', function () {
      if (raf) cancelAnimationFrame(raf);
      if (reduce) { show(btns.length - 1); return; }
      var t0 = null, dur = 4200, cur = -1;
      var ends = btns.map(function (b) { return parseFloat(b.getAttribute('data-end')); });
      function step(t) {
        if (t0 === null) t0 = t;
        var f = Math.min(1, (t - t0) / dur);
        var p = path.getPointAtLength(f * total);
        place(p);
        var idx = 0; while (idx < ends.length - 1 && p.x > ends[idx]) idx++;
        if (idx !== cur) { cur = idx; show(idx, false); }
        raf = f < 1 ? requestAnimationFrame(step) : null;
      }
      raf = requestAnimationFrame(step);
    });
    show(0);
  });
})();

/* Clickable brain map (.brainmap) */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.brainmap'), function (box) {
    var hits = Array.prototype.slice.call(box.querySelectorAll('[data-k]'));
    var infos = Array.prototype.slice.call(box.querySelectorAll('.bm-info'));
    function pick(k) {
      hits.forEach(function (h) {
        var on = h.getAttribute('data-k') === k;
        if (h.tagName === 'BUTTON') h.setAttribute('aria-pressed', on ? 'true' : 'false');
        else h.classList.toggle('is-on', on);
      });
      infos.forEach(function (n) { n.hidden = n.getAttribute('data-for') !== k; });
      var svg = box.querySelector('svg'); if (svg) svg.classList.add('has-pick');
    }
    hits.forEach(function (h) {
      h.addEventListener('click', function () { pick(h.getAttribute('data-k')); });
      if (h.tagName !== 'BUTTON') h.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(h.getAttribute('data-k')); }
      });
    });
    var first = box.querySelector('.pill-row button[aria-pressed="true"]') || hits[0];
    pick(first.getAttribute('data-k'));
  });
})();

/* Sympathetic / parasympathetic switch (.ans) */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.ans'), function (box) {
    var btns = Array.prototype.slice.call(box.querySelectorAll('.ans-modes button'));
    var items = Array.prototype.slice.call(box.querySelectorAll('.ans-list span[data-sym]'));
    var pupil = box.querySelector('.pupil');
    var state = box.querySelector('.ans-state');
    function set(mode) {
      box.setAttribute('data-mode', mode);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === mode ? 'true' : 'false'); });
      items.forEach(function (s) { s.textContent = s.getAttribute('data-' + mode); });
      if (pupil) pupil.setAttribute('r', mode === 'sym' ? '11' : '5');
      if (state) state.textContent = box.querySelector('.ans-modes button[data-mode="' + mode + '"]').getAttribute('data-state');
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-mode')); }); });
    set(box.getAttribute('data-mode') || 'sym');
  });
})();

/* ---- Unit 4 components ---- */
/* Generic picker (.picker, .lightsw, .syn2): buttons with data-k show the panel with matching data-for, or set data-mode */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.picker'), function (box) {
    var btns = Array.prototype.slice.call(box.querySelectorAll('.pill-row button[data-k]'));
    var panels = Array.prototype.slice.call(box.querySelectorAll('[data-for]'));
    function pick(k) {
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === k ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = p.getAttribute('data-for') !== k; });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-k')); }); });
    var first = btns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || btns[0];
    if (first) pick(first.getAttribute('data-k'));
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-modes]'), function (box) {
    var btns = Array.prototype.slice.call(box.querySelectorAll('.pill-row button[data-mode]'));
    var state = box.querySelector('.mode-state');
    function set(m) {
      box.setAttribute('data-mode', m);
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === m ? 'true' : 'false'); });
      var on = btns.filter(function (b) { return b.getAttribute('data-mode') === m; })[0];
      if (state && on) state.innerHTML = on.getAttribute('data-state');
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-mode')); }); });
    set(box.getAttribute('data-mode') || (btns[0] && btns[0].getAttribute('data-mode')));
  });
})();

/* Sleep-debt calculator (.debt): age groups carry the Table 4.1 ranges */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.debt'), function (box) {
    var sel = box.querySelector('select');
    var range = box.querySelector('input[type=range]');
    var hrs = box.querySelector('.debt-hours b');
    var scale = box.querySelector('.debt-scale');
    var may = scale.querySelector('.may'), rec = scale.querySelector('.rec'), pin = scale.querySelector('.pin');
    var verdict = box.querySelector('.debt-verdict');
    var week = box.querySelector('.debt-week');
    var note = box.querySelector('.debt-note');
    var MIN = parseFloat(range.min), MAX = parseFloat(range.max);
    function pct(v) { return ((Math.max(MIN, Math.min(MAX, v)) - MIN) / (MAX - MIN) * 100) + '%'; }
    function fmt(v) { return (Math.round(v * 10) / 10).toString().replace(/\.0$/, ''); }
    function draw() {
      var o = sel.options[sel.selectedIndex];
      var rl = parseFloat(o.getAttribute('data-rl')), rh = parseFloat(o.getAttribute('data-rh'));
      var ml = parseFloat(o.getAttribute('data-ml')), mh = parseFloat(o.getAttribute('data-mh'));
      var h = parseFloat(range.value);
      hrs.textContent = fmt(h);
      range.setAttribute('aria-valuetext', psyT('debt.valuetext', '{h} hours a night', { h: fmt(h) }));
      may.style.left = pct(ml); may.style.width = 'calc(' + pct(mh) + ' - ' + pct(ml) + ')';
      rec.style.left = pct(rl); rec.style.width = 'calc(' + pct(rh) + ' - ' + pct(rl) + ')';
      pin.style.left = pct(h);
      var v, cls;
      if (h >= rl && h <= rh) { v = psyT('debt.rec', 'Recommended'); cls = 'yes'; }
      else if (h >= ml && h <= mh) { v = psyT('debt.may', 'May be appropriate'); cls = 'may'; }
      else { v = psyT('debt.no', 'Not recommended'); cls = 'no'; }
      verdict.textContent = v;
      verdict.className = 'verdict debt-verdict ' + (cls === 'may' ? '' : cls);
      if (cls === 'may') { verdict.style.background = 'var(--note-bg)'; verdict.style.color = 'var(--note)'; }
      else { verdict.style.background = ''; verdict.style.color = ''; }
      var short = Math.max(0, rl - h);
      week.textContent = fmt(short * 7) + ' ' + psyT('debt.hrs', 'h');
      note.textContent = short > 0
        ? psyT('debt.short', 'That is {s} h a night below the low end of the recommended {lo}–{hi} h. Night after night, the shortfall builds into a sleep debt.', { s: fmt(short), lo: fmt(rl), hi: fmt(rh) })
        : (h > rh ? psyT('debt.over', 'No shortfall, though this is more than the recommended {lo}–{hi} h.', { lo: fmt(rl), hi: fmt(rh) }) : psyT('debt.ok', 'No shortfall: this is inside the recommended {lo}–{hi} h.', { lo: fmt(rl), hi: fmt(rh) }));
    }
    sel.addEventListener('change', function () {
      var o = sel.options[sel.selectedIndex];
      range.value = o.getAttribute('data-start') || o.getAttribute('data-rl');
      draw();
    });
    range.addEventListener('input', draw);
    draw();
  });
})();

/* EEG explorer (.eeg): draws a scrolling schematic trace for each stage */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.eeg'), function (box) {
    var btns = Array.prototype.slice.call(box.querySelectorAll('.pill-row button[data-k]'));
    var infos = Array.prototype.slice.call(box.querySelectorAll('.eeg-info'));
    var wave = box.querySelector('.wave');
    var marks = box.querySelector('.marks');
    var waveName = box.querySelector('.eeg-wave'), hz = box.querySelector('.eeg-hz');
    var ampM = box.querySelector('.eeg-amp i'), frqM = box.querySelector('.eeg-frq i');
    var W = 600, MID = 70;
    /* seeded noise so each stage looks the same every visit */
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    /* window = 2 seconds over 600 px */
    function trace(k) {
      seed = 7;
      var pts = [], N = 1200, i, t, y, x;
      var phase2 = rnd() * 6, jit = [];
      for (i = 0; i <= 2 * N; i++) jit.push((rnd() - .5));
      for (i = 0; i <= 2 * N; i++) {
        x = i * (2 * W) / (2 * N);
        t = (x % W) / W * 2; /* seconds within one 600px window, so the trace tiles seamlessly */
        var j = jit[i % N] ;
        if (k === 'awake') y = 5 * Math.sin(2 * Math.PI * 21 * t) + 3 * Math.sin(2 * Math.PI * 27 * t + phase2) + 2.2 * j;
        else if (k === 'rem') y = 6 * Math.sin(2 * Math.PI * 18 * t) + 3 * Math.sin(2 * Math.PI * 9 * t + phase2) + 2.5 * j;
        else if (k === 'stage1') {
          var a = 12 * Math.sin(2 * Math.PI * 10 * t), th = 17 * Math.sin(2 * Math.PI * 5.5 * t + 1);
          var mix = Math.max(0, Math.min(1, (t - .8) / .4));
          y = a * (1 - mix) + th * mix + 2 * j;
        } else if (k === 'stage2') {
          var sp = Math.exp(-Math.pow((t - .45) / .11, 2));
          y = 15 * (1 - .85 * sp) * Math.sin(2 * Math.PI * 5 * t) + 2 * j;
          y += 17 * sp * Math.sin(2 * Math.PI * 14 * t);
          var kc = t - 1.35;
          y += -48 * Math.exp(-Math.pow(kc / .05, 2)) + 30 * Math.exp(-Math.pow((kc - .12) / .07, 2));
        } else y = 46 * Math.sin(2 * Math.PI * 1.5 * t) + 6 * Math.sin(2 * Math.PI * 4 * t + phase2) + 2 * j;
        pts.push((i ? 'L' : 'M') + x.toFixed(1) + ' ' + (MID - y).toFixed(1));
      }
      return pts.join('');
    }
    function show(k) {
      var b = btns.filter(function (x) { return x.getAttribute('data-k') === k; })[0];
      btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      infos.forEach(function (n) { n.hidden = n.getAttribute('data-for') !== k; });
      wave.setAttribute('d', trace(k));
      waveName.textContent = b.getAttribute('data-wave');
      hz.textContent = b.getAttribute('data-hz');
      ampM.style.setProperty('--w', b.getAttribute('data-amp') + '%');
      frqM.style.setProperty('--w', b.getAttribute('data-frq') + '%');
      var sp = psyT('eeg.spindle', 'sleep spindle'), kc = psyT('eeg.kcomplex', 'K-complex');
      var m2 = '<line class="mark-l" x1="135" y1="8" x2="135" y2="132"/><text class="mark" x="141" y="20">' + sp + '</text><line class="mark-l" x1="405" y1="8" x2="405" y2="132"/><text class="mark" x="411" y="20">' + kc + '</text>';
      var m1 = '<text class="mark" x="8" y="20">' + psyT('eeg.alpha', 'alpha') + '</text><text class="mark" x="390" y="20">' + psyT('eeg.theta', '→ theta') + '</text>';
      var mk = k === 'stage2' ? m2 : k === 'stage1' ? m1 : '';
      marks.innerHTML = mk ? '<g>' + mk + '</g><g transform="translate(600 0)">' + mk + '</g>' : '';
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-k')); }); });
    show((btns.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0] || btns[0]).getAttribute('data-k'));
  });
})();

/* Hypnogram (.hypno): data-seq = "stage:minutes,..." ; a playhead walks through the night */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('.hypno'), function (box) {
    var svg = box.querySelector('svg');
    var seq = box.getAttribute('data-seq').split(',').map(function (s) { var p = s.split(':'); return { s: p[0], m: parseFloat(p[1]) }; });
    var X0 = 70, X1 = 590, Ytop = 24, step = 34;
    var LV = { W: 0, R: 1, '1': 2, '2': 3, '3': 4 };
    var NAMES = { W: psyT('hyp.W', 'Awake'), R: psyT('hyp.R', 'REM sleep'), '1': psyT('hyp.1', 'NREM stage 1'), '2': psyT('hyp.2', 'NREM stage 2'), '3': psyT('hyp.3', 'NREM stage 3 (slow-wave)') };
    var total = seq.reduce(function (a, b) { return a + b.m; }, 0);
    function X(min) { return X0 + min / total * (X1 - X0); }
    function Y(s) { return Ytop + LV[s] * step; }
    var d = '', t = 0, rem = '', deep = '';
    seq.forEach(function (seg, i) {
      var x1 = X(t), x2 = X(t + seg.m), y = Y(seg.s);
      d += (i ? 'L' : 'M') + x1.toFixed(1) + ' ' + y + 'L' + x2.toFixed(1) + ' ' + y;
      if (seg.s === 'R') rem += 'M' + x1.toFixed(1) + ' ' + y + 'L' + x2.toFixed(1) + ' ' + y;
      if (seg.s === '3') deep += '<rect class="deep" x="' + x1.toFixed(1) + '" y="' + (y - 4) + '" width="' + (x2 - x1).toFixed(1) + '" height="' + (Ytop + 4 * step + 4 - (y - 4)) + '"/>';
      seg.a = t; t += seg.m;
    });
    box.querySelector('.deep-g').innerHTML = deep;
    box.querySelector('.path').setAttribute('d', d);
    box.querySelector('.rem').setAttribute('d', rem);
    var head = box.querySelector('.head-g'), dot = box.querySelector('.head-dot');
    var read = box.querySelector('.hypno-read');
    var playBtn = box.querySelector('.hypno-play');
    function at(min) {
      var seg = seq[seq.length - 1];
      for (var i = 0; i < seq.length; i++) if (min < seq[i].a + seq[i].m) { seg = seq[i]; break; }
      head.setAttribute('transform', 'translate(' + X(min).toFixed(1) + ' 0)');
      dot.setAttribute('cy', Y(seg.s));
      var h = Math.floor(min / 60), m = Math.floor(min % 60);
      read.innerHTML = psyT('hyp.at', '<b>{h} h {m} min</b> into the night: {stage}.', { h: h, m: (m < 10 ? '0' : '') + m, stage: NAMES[seg.s] });
    }
    var raf = null;
    function play() {
      if (raf) cancelAnimationFrame(raf);
      if (reduce) { at(total - 1); return; }
      var t0 = null, dur = 16000;
      function stepF(ts) {
        if (t0 === null) t0 = ts;
        var f = Math.min(1, (ts - t0) / dur);
        at(f * (total - 0.01));
        raf = f < 1 ? requestAnimationFrame(stepF) : null;
      }
      raf = requestAnimationFrame(stepF);
    }
    if (playBtn) playBtn.addEventListener('click', play);
    svg.addEventListener('pointermove', function (e) {
      var r = svg.getBoundingClientRect();
      var vx = (e.clientX - r.left) / r.width * 600;
      if (vx < X0 || vx > X1) return;
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      at((vx - X0) / (X1 - X0) * (total - 0.01));
    });
    at(0);
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: .5 });
      io.observe(svg);
    }
  });
})();

/* ---- Unit 5 components ---- */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function onVisible(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: .4 });
    io.observe(el);
  }

  /* Wavelength (nm) to an approximate display colour (after Dan Bruton's approximation) */
  function nmToRgb(w) {
    var r = 0, g = 0, b = 0;
    if (w < 440) { r = -(w - 440) / 60; b = 1; }
    else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = -(w - 510) / 20; }
    else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = -(w - 645) / 65; }
    else { r = 1; }
    var f = 1;
    if (w < 420) f = .3 + .7 * (w - 380) / 40;
    else if (w > 700) f = .3 + .7 * (740 - w) / 40;
    return [r * f, g * f, b * f];
  }
  function rgbCss(c, k) { k = k == null ? 1 : k; return 'rgb(' + c.map(function (v) { return Math.round(255 * Math.pow(Math.max(0, v * k), .8)); }).join(',') + ')'; }
  function colourName(w) {
    if (w < 450) return psyT('col.violet', 'Violet');
    if (w < 485) return psyT('col.blue', 'Blue');
    if (w < 500) return psyT('col.bluegreen', 'Blue-green');
    if (w < 550) return psyT('col.green', 'Green');
    if (w < 570) return psyT('col.yellowgreen', 'Yellow-green');
    if (w < 590) return psyT('col.yellow', 'Yellow');
    if (w < 625) return psyT('col.orange', 'Orange');
    return psyT('col.red', 'Red');
  }

  /* Step chain (.chain-fig): one step lit at a time, with play / pause / step */
  $$('.chain-fig').forEach(function (box) {
    var items = $$('.chain li', box), say = $('.chain-say', box);
    var btnPlay = $('.ch-play', box), btnPrev = $('.ch-prev', box), btnNext = $('.ch-next', box);
    var i = 0, timer = null;
    function show(k) {
      i = (k + items.length) % items.length;
      items.forEach(function (li, n) { li.classList.toggle('on', n === i); li.classList.toggle('done', n < i); });
      if (say) say.innerHTML = psyT('ch.step', '<b>Step {i} of {n}:</b> ', { i: i + 1, n: items.length }) + items[i].getAttribute('data-say');
    }
    function stop() { clearInterval(timer); timer = null; if (btnPlay) btnPlay.textContent = psyT('ch.play', 'Play'); }
    function play() { stop(); timer = setInterval(function () { show(i + 1); }, 2600); if (btnPlay) btnPlay.textContent = psyT('ch.pause', 'Pause'); }
    if (btnPlay) btnPlay.addEventListener('click', function () { timer ? stop() : play(); });
    if (btnPrev) btnPrev.addEventListener('click', function () { stop(); show(i - 1); });
    if (btnNext) btnNext.addEventListener('click', function () { stop(); show(i + 1); });
    items.forEach(function (li, n) { li.addEventListener('click', function () { stop(); show(n); }); });
    show(0);
    if (!reduce) onVisible(box, play);
  });

  /* Inattentional blindness demo (.ib), modelled on Most et al. (2000) */
  $$('.ib').forEach(function (box) {
    var svg = $('svg', box), layer = $('.ib-layer', box), cover = $('.ib-cover-g', box);
    var startBtn = $('.ib-start', box), msg = $('.ib-msg', box), askRow = $('.ib-ask', box);
    var W = 520, H = 300, shapes = [], cross, raf = null, t0 = 0, bounces = 0, DUR = 14000;
    function rnd(a, b) { return a + Math.random() * (b - a); }
    function make(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    function build() {
      layer.innerHTML = ''; shapes = []; bounces = 0;
      for (var n = 0; n < 8; n++) {
        var white = n < 4, sq = n % 2 === 0, s = 26;
        var el = sq ? make('rect', { width: s, height: s, class: white ? 'ib-w' : 'ib-b' }) : make('circle', { r: s / 2, class: white ? 'ib-w' : 'ib-b' });
        layer.appendChild(el);
        var sp = rnd(1.4, 2.2), a = rnd(0, Math.PI * 2);
        shapes.push({ el: el, sq: sq, s: s, white: white, x: rnd(30, W - 60), y: rnd(30, H - 60), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp });
      }
      cross = make('path', { d: 'M-6 -18h12v12h12v12h-12v12h-12v-12h-12v-12h12z', class: 'ib-x', transform: 'translate(-40,' + (H / 2) + ')' });
      layer.appendChild(cross);
    }
    function frame(t) {
      if (!t0) t0 = t;
      var el = t - t0;
      shapes.forEach(function (o) {
        o.x += o.vx; o.y += o.vy;
        var hit = false;
        if (o.x < 0) { o.x = 0; o.vx *= -1; hit = true; }
        if (o.x > W - o.s) { o.x = W - o.s; o.vx *= -1; hit = true; }
        if (o.y < 0) { o.y = 0; o.vy *= -1; hit = true; }
        if (o.y > H - o.s) { o.y = H - o.s; o.vy *= -1; hit = true; }
        if (hit && o.white) bounces++;
        if (o.sq) { o.el.setAttribute('x', o.x); o.el.setAttribute('y', o.y); }
        else { o.el.setAttribute('cx', o.x + o.s / 2); o.el.setAttribute('cy', o.y + o.s / 2); }
      });
      /* the red cross crosses the screen between 5 s and 10 s */
      var p = Math.min(1, Math.max(0, (el - 5000) / 5000));
      cross.setAttribute('transform', 'translate(' + (-40 + p * (W + 80)) + ',' + (H / 2) + ')');
      if (el < DUR) raf = requestAnimationFrame(frame);
      else finish();
    }
    function finish() {
      raf = null; layer.innerHTML = ''; cover.style.display = '';
      $('text', cover).textContent = psyT('ib.up', 'Time is up');
      msg.innerHTML = psyT('ib.ask', '<b>How many bounces did you count?</b> Before checking, answer one more question:');
      askRow.hidden = false; startBtn.disabled = false; startBtn.textContent = psyT('ib.again', 'Run it again');
    }
    $$('button[data-saw]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var saw = b.getAttribute('data-saw') === 'yes';
        askRow.hidden = true;
        msg.innerHTML = (saw ? psyT('ib.saw', '<b>You spotted it.</b> ') : psyT('ib.missed', '<b>You missed it, like many people do.</b> ')) +
          psyT('ib.result', 'A red cross slid across the middle of the screen for about five seconds. The white shapes bounced about {b} times. In Most and colleagues’ study, about one third of participants who were counting did not notice the cross.', { b: bounces });
      });
    });
    startBtn.addEventListener('click', function () {
      if (raf) return;
      build(); cover.style.display = 'none'; askRow.hidden = true; startBtn.disabled = true;
      msg.innerHTML = psyT('ib.go', '<b>Count every time a white shape bounces off an edge.</b> Ignore the black shapes.');
      t0 = 0; raf = requestAnimationFrame(frame);
    });
  });

  /* Wave anatomy explorer (.wavex): labels sit in a left margin so they never cross the wave */
  $$('.wavex:not(.lightx)').forEach(function (box) {
    var path = $('.w', box), amp = $('input[name=amp]', box), wl = $('input[name=wl]', box);
    var read = $('.fig-read', box), oA = $('output[name=oa]', box), oW = $('output[name=ow]', box);
    var X0 = 130, X1 = 585, MID = 130, BX = 108;
    function set(sel, attrs) { var e = $(sel, box); for (var k in attrs) e.setAttribute(k, attrs[k]); }
    function draw() {
      var A = +amp.value, L = +wl.value, d = '';
      for (var x = X0; x <= X1; x += 2) {
        var y = MID - A * Math.cos(2 * Math.PI * (x - X0 - L / 4) / L);
        d += (x === X0 ? 'M' : 'L') + x + ' ' + y.toFixed(1);
      }
      path.setAttribute('d', d);
      var c1 = X0 + L / 4, t1 = c1 + L / 2, wy = MID - A - 16;
      set('.g-amp', { d: 'M' + BX + ' ' + MID + 'V' + (MID - A) + 'M' + (BX - 5) + ' ' + (MID - A) + 'h10M' + (BX - 5) + ' ' + MID + 'h10' });
      set('.gd-crest', { x1: BX + 6, x2: c1, y1: MID - A, y2: MID - A });
      set('.gd-trough', { x1: BX + 6, x2: t1, y1: MID + A, y2: MID + A });
      set('.t-amp', { x: BX - 10, y: MID - A / 2 + 4 });
      set('.lbl-crest', { x: BX - 10, y: MID - A + 4 });
      set('.lbl-trough', { x: BX - 10, y: MID + A + 4 });
      set('.g-wl', { d: 'M' + c1 + ' ' + wy + 'H' + (c1 + L) + 'M' + c1 + ' ' + (wy - 6) + 'v12M' + (c1 + L) + ' ' + (wy - 6) + 'v12' });
      set('.t-wl', { x: c1 + L / 2, y: wy - 9 });
      var waves = (X1 - X0) / L;
      oA.textContent = A <= 45 ? psyT('wx.small', 'Small') : A <= 70 ? psyT('wx.medium', 'Medium') : psyT('wx.large', 'Large');
      oW.textContent = L <= 120 ? psyT('wx.short', 'Short') : L <= 220 ? psyT('wx.medium', 'Medium') : psyT('wx.long', 'Long');
      read.innerHTML = psyT('wx.fit', '<b>{w} waves</b> fit across the box. ', { w: waves.toLocaleString(psyT('u5.locale', 'en-US'), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) }) +
        (L <= 120 ? psyT('wx.hi', 'Short wavelength, so more waves pass a point each second: <b>high frequency</b>.') :
          L <= 220 ? psyT('wx.mid', 'A middle wavelength gives a <b>middle frequency</b>.') : psyT('wx.lo', 'Long wavelength, so fewer waves pass a point each second: <b>low frequency</b>.'));
    }
    amp.addEventListener('input', draw); wl.addEventListener('input', draw); draw();
  });

  /* Light explorer (.lightx): wavelength to colour, amplitude to brightness */
  $$('.lightx').forEach(function (box) {
    var nm = $('input[name=nm]', box), am = $('input[name=am]', box), path = $('.w', box);
    var sw = $('.swatch', box), name = $('.name', box), oN = $('output[name=on]', box), oA = $('output[name=oa]', box);
    function draw() {
      var w = +nm.value, A = +am.value, c = nmToRgb(w), k = .25 + .75 * A / 100;
      var L = 40 + (w - 380) / 360 * 120, d = '';
      for (var x = 10; x <= 590; x += 2) {
        var y = 70 - (A * .55) * Math.sin(2 * Math.PI * (x - 10) / L);
        d += (x === 10 ? 'M' : 'L') + x + ' ' + y.toFixed(1);
      }
      path.setAttribute('d', d); path.style.stroke = rgbCss(c, 1);
      sw.style.background = rgbCss(c, k);
      oN.textContent = w + ' nm'; oA.textContent = A < 35 ? psyT('lx.low', 'Low') : A < 70 ? psyT('lx.medium', 'Medium') : psyT('lx.high', 'High');
      name.innerHTML = colourName(w) + '<small>' + (A < 35 ? psyT('lx.dim', 'dim') : A < 70 ? psyT('lx.mod', 'moderately bright') : psyT('lx.bright', 'bright')) + ' · ' + (w < 500 ? psyT('lx.short', 'shorter wavelength') : w < 600 ? psyT('lx.mid', 'middle wavelength') : psyT('lx.long', 'longer wavelength')) + '</small>';
    }
    nm.addEventListener('input', draw); am.addEventListener('input', draw); draw();
  });

  /* Tone player (.tone): Web Audio, kept quiet on purpose */
  $$('.tone').forEach(function (box) {
    var f = $('input[name=fq]', box), v = $('input[name=vol]', box), oF = $('output[name=of]', box), oV = $('output[name=ov]', box);
    var btn = $('.play', box), read = $('.fig-read', box), shapeBtns = $$('.pill-row button[data-wave]', box);
    var ctx = null, osc = null, gain = null, shape = 'sine';
    function hz() { return Math.round(20 * Math.pow(1000, +f.value / 1000)); }
    function paint() {
      var h = hz();
      oF.textContent = h.toLocaleString(psyT('u5.locale', 'en-US')) + ' Hz';
      oV.textContent = +v.value < 34 ? psyT('tn.soft', 'Soft') : +v.value < 67 ? psyT('tn.medium', 'Medium') : psyT('tn.loud', 'Louder');
      read.innerHTML = h < 250 ? psyT('tn.low', '<b>Low frequency:</b> heard as a low pitch.') : h < 2000 ? psyT('tn.mid', '<b>Middle frequency:</b> a middle pitch, where hearing is most sensitive.') : h < 12000 ? psyT('tn.high', '<b>High frequency:</b> heard as a high pitch.') : psyT('tn.vhigh', '<b>Very high frequency:</b> near the top of the human range; some listeners and many speakers cannot reproduce it.');
      if (osc) { osc.frequency.setValueAtTime(h, ctx.currentTime); gain.gain.setTargetAtTime(level(), ctx.currentTime, .02); }
    }
    function level() { return .02 + .1 * (+v.value / 100); }
    function stop() {
      if (!osc) return;
      var o = osc, g = gain; osc = null;
      g.gain.setTargetAtTime(0, ctx.currentTime, .03); setTimeout(function () { try { o.stop(); } catch (e) {} }, 200);
      btn.lastChild.textContent = psyT('tn.play', ' Play tone');
    }
    btn.addEventListener('click', function () {
      if (osc) { stop(); return; }
      try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { read.textContent = psyT('tn.noaudio', 'This browser cannot play audio.'); return; }
      if (ctx.state === 'suspended') ctx.resume();
      osc = ctx.createOscillator(); gain = ctx.createGain();
      osc.type = shape; osc.frequency.value = hz(); gain.gain.value = 0;
      osc.connect(gain); gain.connect(ctx.destination); osc.start();
      gain.gain.setTargetAtTime(level(), ctx.currentTime, .03);
      btn.lastChild.textContent = psyT('tn.stop', ' Stop');
      setTimeout(function () { if (osc) stop(); }, 4000);
    });
    shapeBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        shape = b.getAttribute('data-wave');
        shapeBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        if (osc) osc.type = shape;
      });
    });
    f.addEventListener('input', paint); v.addEventListener('input', paint); paint();
  });

  /* Cone sensitivity explorer (.cones): curves drawn from three peaks */
  $$('.cones').forEach(function (box) {
    var PEAK = { s: 455, m: 535, l: 580 }, SIG = { s: 30, m: 42, l: 45 };
    var X0 = 50, X1 = 570, Y0 = 210, Y1 = 30;
    function px(w) { return X0 + (w - 380) / 360 * (X1 - X0); }
    function resp(k, w) { var z = (w - PEAK[k]) / SIG[k]; return Math.exp(-z * z / 2); }
    ['s', 'm', 'l'].forEach(function (k) {
      var d = '';
      for (var w = 380; w <= 740; w += 4) d += (w === 380 ? 'M' : 'L') + px(w).toFixed(1) + ' ' + (Y0 - resp(k, w) * (Y0 - Y1)).toFixed(1);
      $('.c-' + k, box).setAttribute('d', d);
    });
    var nm = $('input[name=nm]', box), cur = $('.cursor', box), sw = $('.swatch', box), out = $('output[name=on]', box);
    function draw() {
      var w = +nm.value, x = px(w);
      cur.setAttribute('x1', x); cur.setAttribute('x2', x);
      out.textContent = w + ' nm · ' + colourName(w);
      sw.style.background = rgbCss(nmToRgb(w));
      ['s', 'm', 'l'].forEach(function (k) {
        var r = resp(k, w);
        $('.cb-' + k + ' i', box).style.width = (r * 100).toFixed(0) + '%';
        $('.cb-' + k + ' .v', box).textContent = Math.round(r * 100) + '%';
      });
    }
    nm.addEventListener('input', draw); draw();
  });

  /* Negative afterimage (.after) */
  $$('.after').forEach(function (box) {
    var go = $('.af-go', box), now = $('.af-now', box), reset = $('.af-reset', box), count = $('.count', box), ans = $('.ans', box);
    var timer = null, left = 0;
    function blank() {
      clearInterval(timer); timer = null; box.classList.add('is-blank');
      count.textContent = psyT('af.look', 'Look now');
      ans.innerHTML = psyT('af.what', '<b>What do you see?</b> Keep your eyes on the same spot. <button type="button" class="btn af-show">Show the answer</button>');
      $('.af-show', box).addEventListener('click', function () {
        ans.innerHTML = psyT('af.answer', '<b>Expected afterimage:</b> where the green was, a reddish patch; where the yellow was, a bluish disc; and where the black ring was, a light ring. Each color is replaced by its opponent partner (green–red, yellow–blue, black–white).');
      });
    }
    go.addEventListener('click', function () {
      clearInterval(timer); box.classList.remove('is-blank'); left = 30; count.textContent = left + ' s';
      ans.textContent = psyT('af.stare', 'Stare at the small white dot in the centre and keep your eyes still.');
      timer = setInterval(function () { left--; count.textContent = left + ' s'; if (left <= 0) blank(); }, 1000);
    });
    now.addEventListener('click', blank);
    reset.addEventListener('click', function () { clearInterval(timer); timer = null; box.classList.remove('is-blank'); count.textContent = '30 s'; ans.textContent = psyT('af.reset', 'Press Start, then stare at the white dot until the timer ends.'); });
  });

  /* Basilar membrane explorer (.bmx): place along the membrane by frequency */
  $$('.bmx').forEach(function (box) {
    var f = $('input[name=fq]', box), peak = $('.env', box), dot = $('.peak', box), out = $('output[name=of]', box);
    var bRate = $('.b-rate', box), bPlace = $('.b-place', box), read = $('.fig-read', box);
    var XB = 70, XT = 550; /* base on the left, tip on the right */
    function hz() { return Math.round(20 * Math.pow(1000, +f.value / 1000)); }
    function draw() {
      var h = hz(), p = 1 - Math.log(h / 20) / Math.log(1000); /* 0 = base (high), 1 = tip (low) */
      var x = XB + p * (XT - XB);
      peak.setAttribute('d', 'M' + (x - 70) + ' 100 C ' + (x - 30) + ' 100 ' + (x - 18) + ' 58 ' + x + ' 58 C ' + (x + 18) + ' 58 ' + (x + 30) + ' 100 ' + (x + 70) + ' 100 Z');
      dot.setAttribute('cx', x);
      out.textContent = h.toLocaleString(psyT('u5.locale', 'en-US')) + ' Hz';
      var rate = h <= 4000;
      bRate.className = 'badge ' + (rate ? 'yes' : 'no'); bRate.textContent = rate ? psyT('bm.rateyes', 'Firing rate: helps code it') : psyT('bm.rateno', 'Firing rate: too fast to follow');
      bPlace.className = 'badge yes'; bPlace.textContent = psyT('bm.place', 'Place: codes it');
      read.innerHTML = psyT('bm.read', 'Strongest response {where} of the basilar membrane. ', { where: p < .33 ? psyT('bm.base', 'near the <b>base</b>') : p < .66 ? psyT('bm.middle', 'in the <b>middle</b>') : psyT('bm.tip', 'near the <b>tip</b>') }) +
        (rate ? psyT('bm.both', 'Up to about 4,000 Hz, both the rate of action potentials and the place of activation contribute to pitch.') : psyT('bm.placeonly', 'Above about 4,000 Hz, pitch can only be encoded by place.'));
    }
    f.addEventListener('input', draw); draw();
  });

  /* Apparent motion (.phi): two lights flashing in turn */
  $$('.phi').forEach(function (box) {
    var a = $('.dot-a', box), b = $('.dot-b', box), s = $('input[name=gap]', box), out = $('output[name=og]', box), read = $('.fig-read', box);
    var on = 0, timer = null;
    function tick() { on = 1 - on; a.style.opacity = on ? 1 : 0; b.style.opacity = on ? 0 : 1; }
    function run() {
      clearInterval(timer);
      var ms = +s.value; out.textContent = ms + ' ms';
      read.innerHTML = ms >= 500 ? psyT('phi.slow', '<b>Slow:</b> most people see two separate lights taking turns.') : ms >= 200 ? psyT('phi.mid', '<b>Middle speeds:</b> the light starts to seem to jump across the gap.') : psyT('phi.fast', '<b>Fast:</b> many people now see a single light moving back and forth, although nothing moves.');
      if (reduce) { a.style.opacity = 1; b.style.opacity = .35; return; }
      timer = setInterval(tick, ms);
    }
    s.addEventListener('input', run); onVisible(box, run);
  });

  /* Proximity slider (.grp-prox): move column pairs apart */
  $$('.grp-prox').forEach(function (box) {
    var s = $('input[name=gap]', box), dots = $$('.d', box), read = $('.fig-read', box);
    function draw() {
      var g = +s.value;
      dots.forEach(function (d) {
        var col = +d.getAttribute('data-col'), pair = Math.floor(col / 2), side = col % 2 ? 1 : -1;
        var shift = (pair - 1) * g * 1.6 + side * -g * .55;
        d.style.transform = 'translateX(' + shift.toFixed(1) + 'px)';
      });
      read.innerHTML = g < 4 ? psyT('px.block', 'Evenly spaced: you see <b>one block</b> of dots.') : g < 10 ? psyT('px.pair', 'The columns start to pair up.') : psyT('px.cols', 'Pairs of columns sit close together: you see <b>three columns</b>.');
    }
    s.addEventListener('input', draw); draw();
  });
})();

/* Stimulus-to-perception pathway (.s2p): five stations, four example senses */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var TEXT = {
    vision: ['Light from the environment enters the eye.',
      'Photoreceptors in the retina, rods and cones, detect the light. Detection by a receptor is <b>sensation</b>.',
      'The light causes chemical changes in the photoreceptors, which convert its energy into action potentials. This conversion is <b>transduction</b>.',
      'Action potentials travel along the optic nerve to the brain.',
      'The occipital lobe organizes and interprets the signals, and you consciously see. This is <b>perception</b>.'],
    hearing: ['Sound waves travel down the auditory canal and set the eardrum and ossicles vibrating.',
      'Moving fluid in the cochlea stimulates hair cells on the basilar membrane. Detection by a receptor is <b>sensation</b>.',
      'Hair-cell activation is mechanical: activated hair cells generate neural impulses. This conversion is <b>transduction</b>.',
      'Impulses travel along the auditory nerve, through the inferior colliculus and the thalamus.',
      'The auditory cortex in the temporal lobe processes them, and you hear a meaningful sound. This is <b>perception</b>.'],
    smell: ['Odor molecules in the air reach the mucous membrane at the top of the nose and dissolve in the mucus.',
      'The molecules bind to receptors on the hair-like extensions of olfactory receptor cells. Detection by a receptor is <b>sensation</b>.',
      'Binding causes chemical changes in the cell that produce neural signals. This conversion is <b>transduction</b>.',
      'Signals go to the olfactory bulb, at the tip of the frontal lobe, where the olfactory nerves begin.',
      'From the bulb, information reaches the limbic system and the primary olfactory cortex, and you recognize the smell. This is <b>perception</b>.'],
    touch: ['Pressure, vibration or stretch acts on the skin.',
      'Skin receptors respond: Meissner’s and Pacinian corpuscles to pressure and vibration, Merkel’s disks to light touch, Ruffini corpuscles to stretch. Detection by a receptor is <b>sensation</b>.',
      'The receptor converts the mechanical energy into action potentials. This conversion is <b>transduction</b>.',
      'Signals travel up the spinal cord to the medulla and the thalamus.',
      'The somatosensory cortex, in the parietal lobe, processes them, and you feel the touch. This is <b>perception</b>.']
  };
  var NAMES = psyT('s2p.names', ['Stimulus energy', 'Sensory receptor', 'Transduction', 'Action potentials', 'Brain']);
  ['vision', 'hearing', 'smell', 'touch'].forEach(function (k) { TEXT[k] = psyT('s2p.' + k, TEXT[k]); });
  Array.prototype.forEach.call(document.querySelectorAll('.s2p'), function (box) {
    var items = Array.prototype.slice.call(box.querySelectorAll('.s2p-track li'));
    var say = box.querySelector('.s2p-say'), fill = box.querySelector('.s2p-rail');
    var senseBtns = Array.prototype.slice.call(box.querySelectorAll('.pill-row button[data-sense]'));
    var btnPlay = box.querySelector('.ch-play'), btnPrev = box.querySelector('.ch-prev'), btnNext = box.querySelector('.ch-next');
    var i = 0, timer = null;
    function show(k) {
      i = (k + items.length) % items.length;
      items.forEach(function (li, n) {
        li.classList.toggle('on', n === i); li.classList.toggle('done', n < i);
        li.querySelector('.stn').setAttribute('aria-current', n === i ? 'step' : 'false');
      });
      fill.style.setProperty('--p', i / (items.length - 1));
      say.classList.toggle('last', i === items.length - 1);
      say.innerHTML = '<b>' + (i + 1) + ' · ' + NAMES[i] + '.</b> ' + TEXT[box.getAttribute('data-sense')][i];
    }
    function stop() { clearInterval(timer); timer = null; btnPlay.textContent = psyT('ch.play', 'Play'); }
    function play() { stop(); timer = setInterval(function () { show(i + 1); }, 3200); btnPlay.textContent = psyT('ch.pause', 'Pause'); }
    btnPlay.addEventListener('click', function () { timer ? stop() : play(); });
    btnPrev.addEventListener('click', function () { stop(); show(i - 1); });
    btnNext.addEventListener('click', function () { stop(); show(i + 1); });
    items.forEach(function (li, n) { li.querySelector('.stn').addEventListener('click', function () { stop(); show(n); }); });
    senseBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        box.setAttribute('data-sense', b.getAttribute('data-sense'));
        senseBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        show(i);
      });
    });
    show(0);
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: .5 });
      io.observe(box);
    }
  });
})();

/* ---- Unit 6 components ---- */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function mk(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function clear(g) { while (g.firstChild) g.removeChild(g.firstChild); }
  function seeded(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function setPressed(btns, attr, v) { btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute(attr) === v ? 'true' : 'false'); }); }

  /* Decoder table (.decoder): hide answers until asked */
  $$('.decoder').forEach(function (box) {
    var btn = $('.dec-toggle', box);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var on = !box.classList.contains('show');
      box.classList.toggle('show', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? psyT('u6.hide', 'Hide answers') : psyT('u6.show', 'Show answers');
    });
  });

  /* Conditioning lab (.clab): acquisition, extinction, spontaneous recovery */
  $$('.clab').forEach(function (box) {
    var svg = $('svg', box), gGrid = $('.clab-grid', svg), gBands = $('.clab-bands', svg), gBars = $('.clab-bars', svg), gAxes = $('.clab-axes', svg);
    var read = $('.fig-read', box);
    var X0 = 52, X1 = 588, Y0 = 34, Y1 = 232, UNITS = 40, REST_U = 2;
    var defs = mk('defs', {}, svg);
    var pat = mk('pattern', { id: 'clabHatch', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
    mk('line', { x1: 0, y1: 0, x2: 0, y2: 8, 'class': 'clab-hatch-line' }, pat);
    svg.insertBefore(defs, svg.firstChild);
    [0, .25, .5, .75, 1].forEach(function (v) {
      var y = Y1 - v * (Y1 - Y0);
      mk('line', { x1: X0, x2: X1, y1: y, y2: y }, gGrid);
    });
    mk('path', { d: 'M' + X0 + ' ' + (Y0 - 6) + 'V' + Y1 + 'H' + X1 }, gAxes);
    mk('text', { x: X0 - 8, y: Y0 + 4, 'text-anchor': 'end' }, gAxes, psyT('u6.strong', 'Strong'));
    mk('text', { x: X0 - 8, y: Y1, 'text-anchor': 'end' }, gAxes, psyT('u6.none', 'None'));
    mk('text', { x: 14, y: (Y0 + Y1) / 2, transform: 'rotate(-90 14 ' + (Y0 + Y1) / 2 + ')', 'text-anchor': 'middle' }, gAxes, psyT('u6.crs', 'Strength of CR'));
    mk('text', { x: X1, y: Y1 + 22, 'text-anchor': 'end' }, gAxes, psyT('u6.trials', 'Trials →'));

    var ev, V, peak, used, last;
    var PH = { acq: psyT('u6.ph.acq', 'Acquisition (CS + UCS)'), ext: psyT('u6.ph.ext', 'Extinction (CS alone)'), rest: psyT('u6.ph.rest', 'Pause'), rec: psyT('u6.ph.rec', 'Spontaneous recovery') };
    function reset() { ev = []; V = 0; peak = 0; used = 0; last = null; }
    function add(type) {
      if (type === 'rest') {
        if (last === 'rest' || !ev.length || used + REST_U > UNITS) return false;
        if (V < peak - .02) V = V + .55 * (peak - V); /* part of the extinguished response returns */
        ev.push({ t: 'rest' }); used += REST_U; last = 'rest';
        return true;
      }
      if (used + 1 > UNITS) return false;
      var ph, h;
      if (type === 'pair') { V = V + .3 * (1 - V); peak = Math.max(peak, V); h = V; ph = 'acq'; }
      else { h = V; ph = last === 'rest' && h > .05 ? 'rec' : 'ext'; V = V * .55; }
      ev.push({ t: type, h: h, ph: ph }); used += 1; last = type;
      return true;
    }
    function draw(fresh) {
      clear(gBars); clear(gBands);
      var w = (X1 - X0 - 8) / UNITS, x = X0 + 6, runs = [];
      ev.forEach(function (e, i) {
        var r = runs[runs.length - 1];
        var cls = e.t === 'rest' ? 'rest' : (e.ph === 'rec' ? 'ext' : e.ph);
        if (!r || r.cls !== cls) runs.push(r = { cls: cls, x: x, w: 0, rec: false });
        if (e.ph === 'rec') r.rec = true;
        if (e.t === 'rest') {
          mk('rect', { x: x + 2, y: Y0, width: REST_U * w - 4, height: Y1 - Y0, 'class': 'rest' }, gBands);
          x += REST_U * w; r.w += REST_U * w;
        } else {
          var hh = Math.max(1.5, e.h * (Y1 - Y0));
          var rc = mk('rect', { x: x + w * .14, y: Y1 - hh, width: w * .72, height: hh, rx: 2, 'class': 'ph-' + e.ph + (fresh && i === ev.length - 1 ? ' ph-new' : '') }, gBars);
          mk('title', {}, rc, psyT('u6.trial', '{ph}: trial {n}', { ph: PH[e.ph], n: i + 1 }));
          x += w; r.w += w;
        }
      });
      var NAMES = { acq: psyT('u6.n.acq', ['Acquisition (CS + UCS)', 'Acquisition', 'Acq.']), ext: psyT('u6.n.ext', ['Extinction (CS alone)', 'Extinction', 'Ext.']), rec: psyT('u6.n.rec', ['Spontaneous recovery', 'Recovery', 'Rec.']), rest: psyT('u6.n.rest', ['Pause', 'Rest', '']) };
      runs.forEach(function (r) {
        var opts = NAMES[r.rec ? 'rec' : r.cls], name = '';
        for (var i = 0; i < opts.length; i++) { if (opts[i].length * 6.4 <= r.w) { name = opts[i]; break; } }
        if (name) mk('text', { x: r.x + r.w / 2, y: Y0 - 12, 'text-anchor': 'middle' }, gBands, name);
      });
      var full = used + 1 > UNITS;
      $$('.clab-ctl .btn', box).forEach(function (b) {
        var a = b.getAttribute('data-act');
        if (a === 'pair' || a === 'alone') b.disabled = full;
        if (a === 'rest') b.disabled = !ev.length || last === 'rest' || used + REST_U > UNITS;
      });
    }
    function say(type) {
      var e = ev[ev.length - 1], msg;
      if (!ev.length) msg = psyT('u6.say.ready', '<b>Ready.</b> Pair the tone with food a few times, then try the tone alone, then rest.');
      else if (type === 'demo') msg = psyT('u6.say.demo', '<b>The classic curve:</b> the CR rises with pairings (acquisition), fades when the tone comes alone (extinction), then partly returns after a pause (spontaneous recovery) before fading again.');
      else if (type === 'rest') msg = psyT('u6.say.rest', '<b>Pause.</b> No trials. Pavlov rested his dogs for a couple of hours after extinction. Now present the tone alone and watch the response.');
      else if (type === 'pair') msg = psyT('u6.say.pair', '<b>Tone + food:</b> each pairing strengthens the CR, quickly at first, then by smaller steps. This is acquisition.');
      else if (e.ph === 'rec') msg = psyT('u6.say.rec', '<b>Spontaneous recovery:</b> after the pause the tone alone brings back part of the extinguished response. Keep presenting it alone and it fades again.');
      else msg = psyT('u6.say.alone', '<b>Tone alone:</b> without the UCS the CR weakens trial by trial. This is extinction.');
      if (used + 1 > UNITS && type !== 'demo') msg += psyT('u6.say.full', ' The chart is full; press Clear to start again.');
      read.innerHTML = msg;
    }
    function demo() {
      reset();
      var seq = 'PPPPPPPPP' + 'AAAAAAA' + 'R' + 'AAAAA';
      seq.split('').forEach(function (c) { add(c === 'P' ? 'pair' : c === 'A' ? 'alone' : 'rest'); });
      draw(false); say('demo');
    }
    $$('.clab-ctl .btn', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = b.getAttribute('data-act');
        if (a === 'demo') return demo();
        if (a === 'clear') { reset(); draw(false); return say(); }
        if (add(a)) { draw(true); say(a); }
      });
    });
    demo();
  });

  /* Generalization gradient (.gengrad) */
  $$('.gengrad').forEach(function (box) {
    var svg = $('svg', box), area = $('.gg-area', svg), line = $('.gg-line', svg), axes = $('.gg-axes', svg), marks = $('.gg-marks', svg);
    var probeL = $('.gg-probe-l', svg), probeC = $('.gg-probe-c', svg);
    var input = $('input', box), out = $('output', box), read = $('.fig-read', box);
    var btns = $$('.pill-row button', box);
    var X0 = 60, X1 = 560, Y0 = 28, Y1 = 196;
    var mode = box.getAttribute('data-mode') || 'gen';
    function sx(s) { return X0 + (s / 100) * (X1 - X0); }
    function sy(v) { return Y1 - v * (Y1 - Y0); }
    function f(s) { var sd = mode === 'gen' ? 34 : 7; var d = 100 - s; return Math.exp(-(d * d) / (2 * sd * sd)); }
    mk('path', { d: 'M' + X0 + ' ' + (Y0 - 8) + 'V' + Y1 + 'H' + (X1 + 10) }, axes);
    mk('text', { x: X0 - 8, y: Y0 + 4, 'text-anchor': 'end' }, axes, psyT('u6.g.likely', 'Likely'));
    mk('text', { x: X0 - 8, y: Y1, 'text-anchor': 'end' }, axes, psyT('u6.g.unlikely', 'Unlikely'));
    mk('text', { x: 16, y: (Y0 + Y1) / 2, transform: 'rotate(-90 16 ' + (Y0 + Y1) / 2 + ')', 'text-anchor': 'middle' }, axes, psyT('u6.g.y', 'Tiger comes running'));
    mk('text', { x: X0, y: Y1 + 20 }, axes, psyT('u6.g.far', 'Very different sound'));
    mk('text', { x: X1, y: Y1 + 20, 'text-anchor': 'end' }, axes, psyT('u6.g.same', 'Identical to the can opener'));
    mk('text', { x: (X0 + X1) / 2, y: Y1 + 38, 'text-anchor': 'middle' }, axes, psyT('u6.g.x', 'Similarity to the conditioned stimulus →'));
    [[100, psyT('u6.g.cs', 'Can opener (CS)')], [78, psyT('u6.g.mixer', 'Electric mixer')]].forEach(function (m) {
      mk('line', { x1: sx(m[0]), x2: sx(m[0]), y1: Y0 - 6, y2: Y1 }, marks);
      mk('text', { x: sx(m[0]) - 4, y: Y0 - 10, 'text-anchor': 'end' }, marks, m[1]);
    });
    function paint() {
      var d = '', i;
      for (i = 0; i <= 100; i += 2) d += (i ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + sy(f(i) * .92).toFixed(1);
      line.setAttribute('d', d);
      area.setAttribute('d', d + 'L' + sx(100) + ' ' + Y1 + 'L' + sx(0) + ' ' + Y1 + 'Z');
      var s = +input.value, v = f(s) * .92, px = sx(s), py = sy(v);
      probeL.setAttribute('x1', px); probeL.setAttribute('x2', px); probeL.setAttribute('y1', Y1); probeL.setAttribute('y2', py);
      probeC.setAttribute('cx', px); probeC.setAttribute('cy', py);
      out.textContent = s >= 97 ? psyT('u6.o.self', 'The can opener itself') : s >= 65 ? psyT('u6.o.vsim', 'Very similar') : s >= 35 ? psyT('u6.o.sim', 'Somewhat similar') : psyT('u6.o.diff', 'Very different');
      var lik = v > .7 ? psyT('u6.l.vl', 'very likely') : v > .4 ? psyT('u6.l.fl', 'fairly likely') : v > .12 ? psyT('u6.l.ul', 'unlikely') : psyT('u6.l.vul', 'very unlikely');
      read.innerHTML = (mode === 'gen'
        ? psyT('u6.g.gen', '<b>Generalization:</b> the response spreads to similar sounds. For this sound, coming running is <b>{lik}</b>.', { lik: lik })
        : psyT('u6.g.disc', '<b>Discrimination:</b> only the can opener is followed by food, so the response narrows to it. For this sound, coming running is <b>{lik}</b>.', { lik: lik }));
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { mode = b.getAttribute('data-g'); box.setAttribute('data-mode', mode); setPressed(btns, 'data-g', mode); paint(); });
    });
    input.addEventListener('input', paint);
    paint();
  });

  /* Reinforcement schedule explorer (.sched): one cumulative record at a time, with each
     reinforcement projected onto the axis the schedule counts (time for interval, responses for ratio).
     Interval times are the book's Table 6.3 examples; response rates and ratio counts are schematic. */
  $$('.sched').forEach(function (box) {
    var svg = $('svg', box), plot = $('.sched-plot', svg), info = $('.sched-info', box), read = $('.sched-read', box);
    var btns = $$('.sched-pick button', box);
    var T = 24, X0 = 104, X1 = 560, Y0 = 62, Y1 = 286;
    var INFO = {
      fi: [psyT('u6.s.fi', 'Fixed interval'), 'interval', true, psyT('u6.s.fi.p', 'Moderate rate, significant pauses after each reinforcement (a “scallop”)'), psyT('u6.s.fi.e', 'June’s hourly pain relief'), psyT('u6.s.fi.x', 'Least productive; easiest to extinguish')],
      vi: [psyT('u6.s.vi', 'Variable interval'), 'interval', false, psyT('u6.s.vi.p', 'Moderate yet steady rate'), psyT('u6.s.vi.e', 'Checking social media; Manuel’s surprise inspections'), psyT('u6.s.vi.x', 'May come quickly once reinforcement stops')],
      fr: [psyT('u6.s.fr', 'Fixed ratio'), 'ratio', true, psyT('u6.s.fr.p', 'High rate, with a short pause after reinforcement'), psyT('u6.s.fr.e', 'Piecework; Carla’s commission'), psyT('u6.s.fr.x', 'May come quickly once reinforcement stops')],
      vr: [psyT('u6.s.vr', 'Variable ratio'), 'ratio', false, psyT('u6.s.vr.p', 'High and steady rate, little if any pause'), psyT('u6.s.vr.e', 'Gambling; Sarah’s slot machine'), psyT('u6.s.vr.x', 'Most productive; most resistant to extinction')]
    };
    /* each curve: pts = [minutes, cumulative responses]; rf = reinforcement points */
    function build() {
      var C = {};
      (function () { var rate = 9, gaps = [8, 30, 14, 22, 6, 34, 18, 26, 12, 28, 10], y = 0, rf = [];
        gaps.forEach(function (g) { if (y + g <= rate * T - 4) { y += g; rf.push([y / rate, y]); } });
        C.vr = { pts: [[0, 0], [T, rate * T]], rf: rf }; })();
      (function () { var rate = 10, every = 20, pause = .7, t = 0, y = 0, pts = [[0, 0]], rf = [];
        while (t < T) { var run = every / rate;
          if (t + run >= T) { pts.push([T, y + rate * (T - t)]); break; }
          t += run; y += every; pts.push([t, y]); rf.push([t, y]);
          var p = Math.min(pause, T - t); t += p; pts.push([t, y]); }
        C.fr = { pts: pts, rf: rf }; })();
      (function () { var rate = 4.5;
        C.vi = { pts: [[0, 0], [T, rate * T]], rf: [5, 7, 10, 20].map(function (t) { return [t, rate * t]; }) }; })();
      (function () { var times = [5, 10, 15, 20], last = 0, y = 0, dt = .1, pts = [[0, 0]], rf = [], t;
        for (t = dt; t <= T + 1e-9; t += dt) {
          var u = Math.min(1, (t - last) / 5); y += 12 * u * u * dt; pts.push([t, y]);
          if (times.length && t >= times[0] - 1e-9) { rf.push([times[0], y]); last = times.shift(); } }
        C.fi = { pts: pts, rf: rf }; })();
      return C;
    }
    var C = build(), YMAX = 0;
    Object.keys(C).forEach(function (k) { C[k].pts.forEach(function (p) { YMAX = Math.max(YMAX, p[1]); }); });
    YMAX *= 1.06;
    function px(t) { return X0 + t / T * (X1 - X0); }
    function py(v) { return Y1 - v / YMAX * (Y1 - Y0); }
    function r1(v) { return Math.round(v); }
    function list(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + psyT('u6.and', ' and ') + a[a.length - 1]; }

    function draw(k) {
      clear(plot);
      var I = INFO[k], interval = I[1] === 'interval', fixed = I[2], c = C[k];
      /* grid and axes */
      [50, 100, 150, 200].forEach(function (v) { if (v < YMAX) mk('line', { x1: X0, x2: X1, y1: py(v), y2: py(v), 'class': 'grid' }, plot); });
      mk('path', { d: 'M' + X0 + ' ' + Y1 + 'H' + (X1 + 6), 'class': 'axis' + (interval ? ' def' : '') }, plot);
      mk('path', { d: 'M' + X0 + ' ' + (Y0 - 6) + 'V' + Y1, 'class': 'axis' + (interval ? '' : ' def') }, plot);
      var tickY = interval ? Y1 + 38 : Y1 + 15;
      [0, 5, 10, 15, 20].forEach(function (m) {
        if (!interval) mk('line', { x1: px(m), x2: px(m), y1: Y1, y2: Y1 + 4, 'class': 'axis' }, plot);
        mk('text', { x: px(m), y: tickY, 'text-anchor': 'middle' }, plot, String(m));
      });
      if (interval) [50, 100, 150, 200].forEach(function (v) { if (v < YMAX) mk('text', { x: X0 - 6, y: py(v) + 4, 'text-anchor': 'end' }, plot, String(v)); });
      mk('text', { x: (X0 + X1) / 2, y: tickY + 20, 'text-anchor': 'middle', 'class': 'ax-t' + (interval ? ' def' : '') }, plot, psyT('u6.time', 'Time (minutes)'));
      var ty = (Y0 + Y1) / 2;
      mk('text', { x: 16, y: ty, transform: 'rotate(-90 16 ' + ty + ')', 'text-anchor': 'middle', 'class': 'ax-t' + (interval ? '' : ' def') }, plot, psyT('u6.cum', 'Cumulative responses'));

      /* projections and the gap ruler on the counted axis */
      var gaps = [], prev = 0;
      c.rf.forEach(function (p, i) {
        var x = px(p[0]), y = py(p[1]);
        if (interval) {
          mk('line', { x1: x, x2: x, y1: y, y2: Y1 + 6, 'class': 'proj' }, plot);
          var g = p[0] - prev, x0 = px(prev);
          mk('rect', { x: x0, y: Y1 + 6, width: x - x0, height: 16, 'class': 'seg ' + (i % 2 ? 'b' : 'a') }, plot);
          mk('text', { x: (x0 + x) / 2, y: Y1 + 18, 'text-anchor': 'middle', 'class': 'seg-l' }, plot, r1(g) + (x - x0 > 60 ? psyT('u6.min', ' min') : ''));
          gaps.push(r1(g)); prev = p[0];
        } else {
          mk('line', { x1: X0 - 18, x2: x, y1: y, y2: y, 'class': 'proj' }, plot);
          var gy = p[1] - prev, y0 = py(prev);
          mk('rect', { x: X0 - 16, y: y, width: 12, height: y0 - y, 'class': 'seg ' + (i % 2 ? 'b' : 'a') }, plot);
          if (y0 - y >= 11) mk('text', { x: X0 - 21, y: (y + y0) / 2 + 4, 'text-anchor': 'end', 'class': 'seg-l' }, plot, String(r1(gy)));
          gaps.push(r1(gy)); prev = p[1];
        }
      });

      /* the curve and its reinforcements */
      var d = c.pts.map(function (p, i) { return (i ? 'L' : 'M') + px(p[0]).toFixed(1) + ' ' + py(p[1]).toFixed(1); }).join('');
      var ln = mk('path', { d: d, 'class': 'ln' }, plot);
      try { ln.style.setProperty('--len', Math.ceil(ln.getTotalLength())); } catch (e) {}
      c.rf.forEach(function (p) { mk('circle', { cx: px(p[0]), cy: py(p[1]), r: 5, 'class': 'rf' }, plot); });

      /* legend and verdict, top left of the plot */
      var lx = X0 - 16;
      mk('text', { x: lx, y: 20, 'class': 'verdict' }, plot, psyT('u6.v.' + k, (fixed ? 'Equal' : 'Uneven') + ' gaps in ' + (interval ? 'time' : 'responses') + ' → ' + (fixed ? 'fixed' : 'variable') + ' ' + (interval ? 'interval' : 'ratio')));
      mk('circle', { cx: lx + 5, cy: 38, r: 5, 'class': 'rf' }, plot);
      mk('text', { x: lx + 15, y: 42, 'class': 'lg' }, plot, psyT('u6.rf', 'Reinforcement'));
      mk('line', { x1: lx + 118, x2: lx + 142, y1: 38, y2: 38, 'class': 'proj' }, plot);
      mk('text', { x: lx + 148, y: 42, 'class': 'lg' }, plot, interval ? psyT('u6.proj.i', 'Projected onto the time axis, the one interval schedules count') : psyT('u6.proj.r', 'Projected onto the response axis, the one ratio schedules count'));

      /* read-out */
      var unit = interval ? 'minutes' : 'responses', msg;
      var times = list(c.rf.map(function (p) { return r1(p[0]); }));
      if (k === 'fi') msg = psyT('u6.m.fi', 'Reinforcement after {t} minutes: always <b>5 minutes apart</b>. Responding early earns nothing, so there is a significant pause after each reinforcement.', { t: times });
      else if (k === 'vi') msg = psyT('u6.m.vi', 'Reinforcement after {t} minutes: gaps of <b>{g} minutes</b>. The next one could come at any time, so responding stays moderate and steady.', { t: times, g: list(gaps) });
      else if (k === 'fr') msg = psyT('u6.m.fr', 'Reinforcement after <b>every {n} responses</b>. Responding is fast, with a short pause after each reinforcement.', { n: gaps[0] });
      else { var avg = Math.round(gaps.reduce(function (a, b) { return a + b; }, 0) / gaps.length);
        msg = psyT('u6.m.vr', 'Reinforcement after gaps of <b>{g}…</b> responses (about {avg} on average). The next win is never predictable, so responding stays high and steady.', { g: gaps.slice(0, 6).join(', '), avg: avg }); }
      read.innerHTML = '<b>' + I[0] + ':</b> ' + msg;
      info.innerHTML = '<div><small>' + psyT('u6.i.pat', 'Response pattern') + '</small><span>' + I[3] + '</span></div><div><small>' + psyT('u6.i.ex', 'Example') + '</small><span>' + I[4] + '</span></div><div><small>' + psyT('u6.i.ext', 'Extinction') + '</small><span>' + I[5] + '</span></div>';
    }
    function pick(k) { box.setAttribute('data-s', k); setPressed(btns, 'data-s', k); draw(k); }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b.getAttribute('data-s')); }); });
    pick(box.getAttribute('data-s') || 'vr');
  });

  /* Tolman's latent learning (.tolman) */
  $$('.tolman').forEach(function (box) {
    var svg = $('svg', box), axes = $('.tol-axes', svg), lines = $('.tol-lines', svg), read = $('.fig-read', box);
    var btns = $$('.pill-row button', box);
    var X0 = 60, X1 = 500, Y0 = 24, Y1 = 220, N = 17;
    function px(s) { return X0 + (s - 1) / (N - 1) * (X1 - X0); }
    function py(v) { return Y1 - v / 110 * (Y1 - Y0); }
    function rew(s) { return 18 + 82 * Math.exp(-(s - 1) / 3.4); }
    function unrew(s) { if (s <= 10) return 100 - 2.4 * (s - 1); if (s === 11) return 52; return rew(s) + 1; }
    mk('path', { d: 'M' + X0 + ' ' + (Y0 - 6) + 'V' + Y1 + 'H' + (X1 + 6) }, axes);
    for (var s = 1; s <= N; s += 2) { mk('text', { x: px(s), y: Y1 + 18, 'text-anchor': 'middle' }, axes, String(s)); }
    mk('text', { x: (X0 + X1) / 2, y: Y1 + 38, 'text-anchor': 'middle' }, axes, psyT('u6.t.session', 'Session'));
    mk('text', { x: 18, y: (Y0 + Y1) / 2, transform: 'rotate(-90 18 ' + (Y0 + Y1) / 2 + ')', 'text-anchor': 'middle' }, axes, psyT('u6.t.y', 'Time to reach the goal'));
    mk('text', { x: X0 - 8, y: Y0 + 6, 'text-anchor': 'end' }, axes, psyT('u6.t.slow', 'Slow'));
    mk('text', { x: X0 - 8, y: Y1, 'text-anchor': 'end' }, axes, psyT('u6.t.fast', 'Fast'));
    function series(fn, from, to, cls) {
      var d = '', g = mk('g', {}, lines);
      for (var s = from; s <= to; s++) d += (s === from ? 'M' : 'L') + px(s).toFixed(1) + ' ' + py(fn(s)).toFixed(1);
      mk('path', { d: d, 'class': cls }, g);
      for (s = from; s <= to; s++) mk('circle', { cx: px(s), cy: py(fn(s)), r: 3.4, 'class': cls }, g);
      return g;
    }
    function draw(food) {
      clear(lines);
      series(rew, 1, N, 'rew');
      series(unrew, 1, food ? N : 10, 'unrew');
      mk('text', { x: X1 + 10, y: py(rew(N)) - 4, 'class': 'lbl rew' }, lines, psyT('u6.t.rew', 'Rewarded'));
      mk('text', { x: X1 + 10, y: py(rew(N)) + 12, 'class': 'lbl rew' }, lines, psyT('u6.t.rew2', 'from the start'));
      if (food) {
        var fx = (px(10) + px(11)) / 2, g = mk('g', { 'class': 'food' }, lines);
        mk('line', { x1: fx, x2: fx, y1: Y0 - 4, y2: Y1 }, g);
        mk('text', { x: fx + 6, y: Y0 + 4 }, g, psyT('u6.t.food', 'Food added to the goal box'));
        mk('text', { x: X1 + 10, y: py(unrew(N)) + 30, 'class': 'lbl unrew' }, lines, psyT('u6.t.unrewA', 'Unrewarded'));
        mk('text', { x: X1 + 10, y: py(unrew(N)) + 46, 'class': 'lbl unrew' }, lines, psyT('u6.t.unrew2', 'at first'));
        read.innerHTML = psyT('u6.t.on', '<b>Food appears:</b> the moment the unrewarded rats have a reason to reach the goal, they run the maze as fast as the rats rewarded all along. They had been learning the layout, a <b>cognitive map</b>, the whole time.');
      } else {
        mk('text', { x: px(10) + 8, y: py(unrew(10)) + 4, 'class': 'lbl unrew' }, lines, psyT('u6.t.unrew', 'Unrewarded'));
        read.innerHTML = psyT('u6.t.off', '<b>Sessions 1–10:</b> without a reward, the unrewarded rats show little sign of learning the maze. Judged by behavior alone, you might think they learned nothing.');
      }
    }
    function set(v) { box.setAttribute('data-food', v); setPressed(btns, 'data-food', v); draw(v === 'on'); }
    btns.forEach(function (b) { b.addEventListener('click', function () { set(b.getAttribute('data-food')); }); });
    set(box.getAttribute('data-food') || 'on');
  });
})();

/* ---- Unit 7 components ---- */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function mk(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  /* Working-backwards planner (.u7-plan): the wedding example from Section 7.3 */
  $$('.u7-plan').forEach(function (box) {
    var slider = $('input', box), out = $('.buf', box);
    var tLeave = $('.t-leave', box), tRoad = $('.t-road', box), sayLeave = $('.say-leave', box);
    var ARRIVE = 15 * 60 + 30, DRIVE = 150;
    function fmt(m) {
      var h = Math.floor(m / 60), mm = m % 60, ap = h >= 12 ? 'PM' : 'AM';
      if (psyT('u7.clock24', '')) return h + ':' + (mm < 10 ? '0' : '') + mm;
      h = h % 12 || 12;
      return h + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap;
    }
    function draw() {
      var b = +slider.value;
      out.textContent = b === 0 ? psyT('u7.none', 'none') : psyT('u7.min', '{b} min', { b: b });
      var road = ARRIVE - DRIVE;
      tRoad.textContent = fmt(road);
      tLeave.textContent = fmt(road - b);
      sayLeave.textContent = b === 0 ? psyT('u7.leave0', 'Leave with no room for traffic: any backup on I-95 makes you late.') : psyT('u7.leave', 'Leave {b} minutes early to absorb traffic around Washington, D.C.', { b: b });
    }
    slider.addEventListener('input', draw);
    draw();
  });

  /* 4 x 4 sudoku (.u7-sudoku): solution from OpenStax Figure 7.11 */
  $$('.u7-sudoku').forEach(function (box) {
    var sol = box.getAttribute('data-sol').replace(/\s/g, '');
    var inputs = $$('input', box), msg = $('.u7-sud-msg', box);
    var t0 = null, timer = null;
    function clock() {
      if (!t0) return '';
      var s = Math.round((Date.now() - t0) / 1000);
      return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2);
    }
    inputs.forEach(function (inp) {
      inp.addEventListener('input', function () {
        inp.value = inp.value.replace(/[^1-4]/g, '').slice(-1);
        inp.classList.remove('bad', 'ok');
        if (!t0) { t0 = Date.now(); timer = setInterval(function () { msg.innerHTML = psyT('u7.timer', 'Timer: <b>{t}</b>', { t: clock() }); }, 1000); }
        var done = inputs.every(function (x) { return x.value; });
        if (done) check(true);
      });
    });
    function check(auto) {
      var wrong = 0, empty = 0;
      inputs.forEach(function (x) {
        var want = sol.charAt(+x.getAttribute('data-i'));
        x.classList.remove('bad', 'ok');
        if (!x.value) { empty++; return; }
        if (x.value === want) x.classList.add('ok'); else { x.classList.add('bad'); wrong++; }
      });
      if (!wrong && !empty) { clearInterval(timer); msg.innerHTML = (t0 ? psyT('u7.solvedIn', '<b>Solved in {t}.</b>', { t: clock() }) : psyT('u7.solved', '<b>Solved.</b>')) + psyT('u7.solvedTail', ' Every row, column and box sums to 10.'); }
      else if (!auto || wrong) msg.innerHTML = psyT('u7.wrong', '<b>{w} wrong</b>, {e} still empty. Each digit 1–4 appears once per row, column and bold box.', { w: wrong, e: empty });
    }
    $('.sud-check', box).addEventListener('click', function () { check(false); });
    $('.sud-show', box).addEventListener('click', function () {
      clearInterval(timer);
      inputs.forEach(function (x) { x.value = sol.charAt(+x.getAttribute('data-i')); x.classList.remove('bad'); x.classList.add('ok'); });
      msg.innerHTML = psyT('u7.shown', 'Solution shown (OpenStax Figure 7.11).');
    });
    $('.sud-reset', box).addEventListener('click', function () {
      clearInterval(timer); t0 = null;
      inputs.forEach(function (x) { x.value = ''; x.classList.remove('bad', 'ok'); });
      msg.textContent = psyT('u7.timerStart', 'The timer starts with your first digit.');
    });
  });

  /* Solution lines that draw themselves: measure their length once */
  $$('.u7-sol.draw').forEach(function (p) {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength())); } catch (e) {}
  });
  /* restart the drawing each time the solution is opened */
  $$('.u7-puzzle').forEach(function (box) {
    $$('.pill-row button[data-mode]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.u7-sol.draw', box).forEach(function (p) { p.style.animation = 'none'; p.getBoundingClientRect(); p.style.animation = ''; });
      });
    });
  });

  /* Bell-curve explorer (.u7-bell): mean 100, SD 15 */
  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + .3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function cdf(z) { return .5 * (1 + erf(z / Math.SQRT2)); }
  $$('.u7-bell').forEach(function (box) {
    var svg = $('svg', box), slider = $('input', box);
    var X0 = 30, X1 = 610, BASE = 190, TOP = 30, LO = 40, HI = 160;
    function X(v) { return X0 + (v - LO) / (HI - LO) * (X1 - X0); }
    function pdf(v) { var z = (v - 100) / 15; return Math.exp(-z * z / 2); }
    function Y(v) { return BASE - pdf(v) * (BASE - TOP); }
    var gBand = mk('g', {}, svg), gArea = mk('g', {}, svg), gCurve = mk('g', {}, svg), gAx = mk('g', {}, svg), gMark = mk('g', {}, svg);
    mk('rect', { x: X(85), y: TOP - 14, width: X(115) - X(85), height: BASE - TOP + 14, 'class': 'band' }, gBand);
    mk('text', { x: X(100), y: TOP - 20, 'text-anchor': 'middle', 'class': 'blab' }, gBand, psyT('u7.avgRange', 'Average range 85–115 · about 68%'));
    var d = '';
    for (var v = LO; v <= HI; v += 1) d += (v === LO ? 'M' : 'L') + X(v).toFixed(1) + ' ' + Y(v).toFixed(1);
    mk('path', { d: d, 'class': 'curve' }, gCurve);
    mk('line', { x1: X0, x2: X1, y1: BASE, y2: BASE, 'class': 'tick' }, gAx);
    [55, 70, 85, 100, 115, 130, 145].forEach(function (v) {
      mk('line', { x1: X(v), x2: X(v), y1: BASE, y2: BASE + 6, 'class': 'tick' }, gAx);
      mk('text', { x: X(v), y: BASE + 22, 'text-anchor': 'middle', 'class': 'tlab' }, gAx, v);
      var sd = (v - 100) / 15;
      mk('text', { x: X(v), y: BASE + 38, 'text-anchor': 'middle', 'class': 'tlab' }, gAx, sd === 0 ? psyT('u7.mean', 'mean') : (sd > 0 ? '+' : '−') + Math.abs(sd) + ' ' + psyT('u7.sd', 'SD'));
    });
    var area = mk('path', { 'class': 'area' }, gArea);
    var line = mk('line', { y2: BASE, 'class': 'mark' }, gMark);
    var dot = mk('circle', { r: 5, 'class': 'mdot' }, gMark);
    var rScore = $('.r-score', box), rSd = $('.r-sd', box), rPct = $('.r-pct', box), say = $('.u7-bell-say', box), out = $('.score-out', box);
    function band(v) {
      if (v < 70) return psyT('u7.b1', 'More than two standard deviations below the mean. An IQ around 70 or below is one of the three criteria for an <strong>intellectual disability</strong>, together with major deficits in adaptive functioning and onset before age 18. Only about 2.2% of people score below 70.');
      if (v < 85) return psyT('u7.b2', 'Between one and two standard deviations below the mean: below the average range.');
      if (v <= 115) return psyT('u7.b3', 'Within one standard deviation of the mean: the <strong>average range</strong>, where about 68% of people score.');
      if (v < 130) return psyT('u7.b4', 'Between one and two standard deviations above the mean: above the average range.');
      return psyT('u7.b5', 'Two or more standard deviations above the mean: the <strong>superior</strong> range (about 2% of people). Schools may use 130 or higher to classify a student as gifted, and Mensa admits people in the top 2%.');
    }
    function draw() {
      var s = +slider.value;
      var p = '';
      for (var v = LO; v <= s; v += 1) p += (v === LO ? 'M' : 'L') + X(v).toFixed(1) + ' ' + Y(v).toFixed(1);
      p += 'L' + X(s).toFixed(1) + ' ' + Y(s).toFixed(1) + 'L' + X(s).toFixed(1) + ' ' + BASE + 'L' + X(LO) + ' ' + BASE + 'Z';
      area.setAttribute('d', p);
      line.setAttribute('x1', X(s)); line.setAttribute('x2', X(s)); line.setAttribute('y1', Y(s));
      dot.setAttribute('cx', X(s)); dot.setAttribute('cy', Y(s));
      var z = (s - 100) / 15, pct = cdf(z) * 100;
      out.textContent = s;
      rScore.textContent = s;
      rSd.textContent = (z > 0 ? '+' : z < 0 ? '−' : '') + Math.abs(z).toFixed(2);
      rPct.textContent = (pct < 1 ? pct.toFixed(2) : pct < 99 ? pct.toFixed(0) : pct.toFixed(1)) + '%';
      say.innerHTML = band(s);
    }
    slider.addEventListener('input', draw);
    draw();
  });

  /* Letter reversals (.u7-tea): variants drawn for this guide after OpenStax Figure 7.17 */
  $$('.u7-tea').forEach(function (box) {
    var w = $('.word', box);
    /* each variant: letters, with flags f = mirrored, s = moved */
    var V = [
      [['t'], ['e'], ['a'], ['p'], ['o'], ['t']],
      [['t'], ['a', 's'], ['e', 's'], ['p'], ['o'], ['t']],
      [['t'], ['e'], ['a'], ['p', 'f'], ['o'], ['t']],
      [['t'], ['e'], ['p', 's'], ['a', 's'], ['o'], ['t']],
      [['t'], ['e'], ['a'], ['o', 's'], ['p', 'fs'], ['t']],
      [['t'], ['e'], ['a'], ['p'], ['t', 's'], ['o', 's']]
    ];
    var i = 0, timer = null;
    function paint() {
      w.innerHTML = '';
      V[i].forEach(function (L) {
        var e = document.createElement('i');
        e.textContent = L[0];
        if (L[1] && L[1].indexOf('f') >= 0) e.className = 'flip';
        else if (L[1] && L[1].indexOf('s') >= 0) e.className = 'swap';
        w.appendChild(e);
      });
      w.setAttribute('aria-label', V[i].map(function (L) { return L[0]; }).join(''));
    }
    var btn = $('.btn', box);
    function stop() { clearInterval(timer); timer = null; btn.textContent = psyT('ch.play', 'Play'); }
    function play() { stop(); timer = setInterval(function () { i = (i + 1) % V.length; paint(); }, 1400); btn.textContent = psyT('ch.pause', 'Pause'); }
    btn.addEventListener('click', function () { timer ? stop() : play(); });
    paint();
    if (!reduce) play();
  });

  /* Dysgraphia (.u7-gr): a sentence "written" letter by letter with uneven size, slant and spacing */
  $$('.u7-gr').forEach(function (box) {
    var svg = $('svg', box), btn = $('.btn', box), TXT = psyT('u7.sentence', 'The dog ran home fast.');
    var timer = null, k = 0, rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(7);
    var glyphs = [], x = 6;
    TXT.split('').forEach(function (ch) {
      var size = 22 + rnd() * 16, rot = (rnd() - .5) * 28, y = 46 + (rnd() - .5) * 18;
      var w = ch === ' ' ? 6 + rnd() * 18 : size * .5 + rnd() * 6;
      glyphs.push({ ch: ch, x: x, y: y, size: size, rot: rot });
      x += w;
    });
    svg.setAttribute('viewBox', '0 0 ' + Math.ceil(x + 10) + ' 76');
    var pen = mk('circle', { r: 4, 'class': 'pen' }, null);
    function draw(n) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      glyphs.slice(0, n).forEach(function (g) {
        if (g.ch === ' ') return;
        mk('text', { x: g.x.toFixed(1), y: g.y.toFixed(1), 'font-size': g.size.toFixed(1), transform: 'rotate(' + g.rot.toFixed(1) + ' ' + g.x.toFixed(1) + ' ' + g.y.toFixed(1) + ')' }, svg, g.ch);
      });
      var g = glyphs[Math.min(n, glyphs.length - 1)];
      if (n < glyphs.length) { pen.setAttribute('cx', g.x + 4); pen.setAttribute('cy', g.y + 4); svg.appendChild(pen); }
    }
    function tick() { k = k >= glyphs.length + 8 ? 0 : k + 1; draw(Math.min(k, glyphs.length)); }
    function stop() { clearInterval(timer); timer = null; btn.textContent = psyT('ch.play', 'Play'); }
    function play() { stop(); timer = setInterval(tick, 260); btn.textContent = psyT('ch.pause', 'Pause'); }
    btn.addEventListener('click', function () { timer ? stop() : play(); });
    draw(glyphs.length);
    if (!reduce) play(); else btn.textContent = psyT('ch.play', 'Play');
    /* restart from the first letter whenever this tab is opened */
    var fig = box.closest('figure');
    if (fig) $$('.pill-row button[data-k="graph"]', fig).forEach(function (t) {
      t.addEventListener('click', function () { k = 0; draw(0); if (!reduce) play(); });
    });
  });

  /* Dyscalculia (.u7-sub): the same small group seen at once vs counted one by one */
  $$('.u7-sub').forEach(function (box) {
    var sa = $('.u7-sub-a', box), sb = $('.u7-sub-b', box), ra = $('.u7-sub-ra', box), rb = $('.u7-sub-rb', box), btn = $('.btn', box);
    var LAYOUTS = {
      3: [[40, 40], [110, 50], [70, 92]],
      4: [[38, 36], [118, 40], [46, 92], [112, 88]],
      5: [[34, 34], [120, 34], [78, 62], [36, 94], [118, 94]]
    };
    var seq = [4, 3, 5], si = 0, step = 0, n = 4, timer = null, da = [], db = [];
    function build() {
      n = seq[si];
      [sa, sb].forEach(function (s) { while (s.firstChild) s.removeChild(s.firstChild); });
      da = LAYOUTS[n].map(function (p) { return mk('circle', { cx: p[0], cy: p[1], r: 14, 'class': 'd on' }, sa); });
      db = LAYOUTS[n].map(function (p, i) {
        var g = mk('g', {}, sb);
        var c = mk('circle', { cx: p[0], cy: p[1], r: 14, 'class': 'd' }, g);
        var t = mk('text', { x: p[0], y: p[1] + 4.5, 'text-anchor': 'middle', 'class': 'n' }, g, '');
        return { c: c, t: t, i: i };
      });
      ra.textContent = n + '!';
      rb.textContent = '…';
      step = 0;
    }
    function tick() {
      if (step < n) {
        var d = db[step]; d.c.setAttribute('class', 'd on'); d.t.textContent = step + 1;
        rb.textContent = (step + 1) + '…';
        step++;
      } else if (step === n) { rb.textContent = n; step++; }
      else if (step < n + 3) step++;
      else { si = (si + 1) % seq.length; build(); }
    }
    function stop() { clearInterval(timer); timer = null; btn.textContent = psyT('ch.play', 'Play'); }
    function play() { stop(); timer = setInterval(tick, 750); btn.textContent = psyT('ch.pause', 'Pause'); }
    btn.addEventListener('click', function () { timer ? stop() : play(); });
    build();
    if (!reduce) play();
    else { while (step <= n) tick(); btn.textContent = psyT('ch.play', 'Play'); }
    var fig = box.closest('figure');
    if (fig) $$('.pill-row button[data-k="calc"]', fig).forEach(function (t) {
      t.addEventListener('click', function () { si = 0; build(); if (!reduce) play(); });
    });
  });
})();

/* ---- Unit 8 components ---- */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function mk(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function keyable(el, fn) {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  }

  /* Digit span (.u8-span): strings from OpenStax Figure 8.5 */
  $$('.u8-span').forEach(function (box) {
    var ROWS = [['9754', '68259', '913825', '5316842', '86951372', '719384273'], ['6419', '67148', '648327', '5963827', '51739826', '163875942']];
    var row = 0, idx = 0, timer = null, best = 0;
    var show = $('.u8-span-show', box), form = $('.u8-span-form', box), input = $('input', form), msg = $('.u8-span-msg', box), start = $('.u8-span-start', box), stop = $('.u8-span-stop', box);
    var log = document.createElement('div'); log.className = 'u8-span-log'; msg.after(log);
    function bestTxt() { return best ? psyT('u8.digits', '{n} digits', { n: best }) : psyT('u8.none', 'none yet'); }
    function idle(t) { show.textContent = t; show.classList.add('idle'); }
    idle(psyT('u8.press', 'Press Start'));
    $$('.pill-row button', box).forEach(function (b) {
      b.addEventListener('click', function () {
        row = +b.getAttribute('data-row');
        $$('.pill-row button', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        reset();
      });
    });
    function reset() { clearTimeout(timer); idx = 0; best = 0; log.innerHTML = ''; form.hidden = true; start.hidden = false; start.textContent = psyT('u8.start', 'Start'); stop.hidden = true; idle(psyT('u8.press', 'Press Start')); msg.textContent = psyT('u8.intro', 'Strings run from 4 to 9 digits. Each is shown for about one second per digit.'); }
    function flash() {
      var s = ROWS[row][idx];
      form.hidden = true; input.value = '';
      idle(psyT('u8.ready', 'Ready?'));
      timer = setTimeout(function () {
        show.classList.remove('idle'); show.textContent = s;
        timer = setTimeout(function () { idle(psyT('u8.recall', 'Recall')); form.hidden = false; input.focus(); }, s.length * 1000);
      }, 900);
    }
    function go() { reset(); start.hidden = true; stop.hidden = false; flash(); }
    start.addEventListener('click', go);
    stop.addEventListener('click', function () {
      clearTimeout(timer); form.hidden = true; stop.hidden = true; start.hidden = false; start.textContent = psyT('u8.again', 'Start again');
      idle(psyT('u8.stopped', 'Stopped'));
      msg.innerHTML = psyT('u8.stopMsg', '<b>Stopped.</b> Longest string recalled: {best}.', { best: bestTxt() });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = ROWS[row][idx], ok = input.value.replace(/\D/g, '') === s;
      if (ok) best = s.length;
      var chip = document.createElement('span'); chip.className = ok ? 'ok' : 'no'; chip.textContent = psyT('u8.digits', '{n} digits', { n: s.length }) + ' ' + (ok ? '✓' : '✗'); log.appendChild(chip);
      show.classList.remove('idle'); show.textContent = s;
      idx++;
      if (idx < ROWS[row].length) {
        msg.innerHTML = (ok ? psyT('u8.ok', '<b>Correct.</b> ') : psyT('u8.no', '<b>Not quite</b>, the string was shown above. ')) + psyT('u8.next', 'Next: {n} digits.', { n: ROWS[row][idx].length });
        form.hidden = true;
        timer = setTimeout(flash, 1600);
      } else {
        form.hidden = true;
        msg.innerHTML = psyT('u8.done', '<b>Done.</b> Longest string recalled: {best}. Miller’s 7 ± 2 predicts 5 to 9; Cowan puts working-memory capacity nearer 4 ± 1.', { best: bestTxt() });
        stop.hidden = true; start.hidden = false; start.textContent = psyT('u8.retry', 'Try again');
      }
    });
  });

  /* Semantic network (.u8-net): selecting a concept spreads activation to its links */
  $$('.u8-net').forEach(function (box) {
    var N = {
      'peanut butter': [100, 60], 'jelly': [100, 180],
      'picnic': [270, 150], 'plate': [240, 50], 'blanket': [370, 90], 'meal': [200, 250], 'nature': [340, 250],
      'flower': [520, 180], 'petal': [530, 60], 'garden': [470, 270], 'plants': [420, 160]
    };
    var E = [['peanut butter', 'jelly', 5],
      ['picnic', 'plate', 4], ['picnic', 'blanket', 3], ['picnic', 'meal', 3], ['picnic', 'nature', 3],
      ['flower', 'petal', 4], ['flower', 'garden', 3], ['flower', 'plants', 3], ['garden', 'plants', 3], ['garden', 'nature', 1.5]];
    function L(k) { return psyT('u8.n.' + k, k); }
    var eg = $('.u8-edges', box), ng = $('.u8-nodes', box), read = $('.u8-net-read', box), nodes = {}, edges = [];
    E.forEach(function (e) {
      var a = N[e[0]], b = N[e[1]];
      edges.push({ a: e[0], b: e[1], el: mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'e', 'stroke-width': e[2] }, eg) });
    });
    Object.keys(N).forEach(function (k) {
      var p = N[k], lab = L(k), w = lab.length * 7.6 + 22;
      var g = mk('g', { class: 'n', tabindex: 0, role: 'button', 'aria-label': lab }, ng);
      mk('rect', { x: p[0] - w / 2, y: p[1] - 15, width: w, height: 30, rx: 15 }, g);
      mk('text', { x: p[0], y: p[1] + 4.5, 'text-anchor': 'middle' }, g, lab);
      nodes[k] = g;
      keyable(g, function () { pick(k); });
    });
    function pick(k) {
      var near = [];
      Object.keys(nodes).forEach(function (n) { nodes[n].classList.remove('on', 'half'); });
      edges.forEach(function (e) {
        var hit = e.a === k || e.b === k;
        e.el.classList.toggle('on', hit);
        if (hit) near.push(e.a === k ? e.b : e.a);
      });
      nodes[k].classList.add('on');
      near.forEach(function (n) { nodes[n].classList.add('half'); });
      var many = near.length > 1, nm = near.map(L).join(psyT('u8.and', ', '));
      read.innerHTML = many ? psyT('u8.net.many', '<b>{k}</b> is fully active; {near} are partly active, so they are easier to recall next.', { k: L(k), near: nm })
        : psyT('u8.net.one', '<b>{k}</b> is fully active; {near} is partly active, so it is easier to recall next.', { k: L(k), near: nm });
    }
    pick('peanut butter');
  });

  /* Forgetting curve (.u8-curve): selectable points */
  $$('.u8-curve').forEach(function (box) {
    var line = $('.u8-cline', box);
    try { line.style.setProperty('--len', Math.ceil(line.getTotalLength())); } catch (e) {}
    var P = [['right after learning', 100], ['20 minutes', 55], ['60 minutes', 40], ['9 hours', 37], ['24 hours', 30], ['48 hours', 25], ['6 days', 20], ['31 days', 10]];
    function T(i) { return psyT('u8.p' + i, P[i][0]); }
    var g = $('.u8-pts', box), read = $('.u8-curve-read', box), pts = [];
    P.forEach(function (p, i) {
      var x = 70 + i * 70.71, y = 250 - p[1] * 2.2;
      var el = mk('g', { class: 'u8-pt', tabindex: 0, role: 'button', 'aria-label': psyT('u8.ptLabel', '{t}: about {p}% retained', { t: T(i), p: p[1] }) }, g);
      mk('circle', { cx: x, cy: y, r: 6.5 }, el);
      mk('text', { x: x, y: y - 13, 'text-anchor': 'middle' }, el, '≈' + p[1] + '%');
      pts.push(el);
      keyable(el, function () { pick(i); });
    });
    function pick(i) {
      pts.forEach(function (p, j) { p.classList.toggle('on', j === i); });
      read.innerHTML = i ? psyT('u8.pt', '<b>{t}</b>: about {p}% retained, so about {f}% forgotten.', { t: T(i), p: P[i][1], f: 100 - P[i][1] })
        : psyT('u8.pt0', '<b>{t}</b>: about {p}% retained.', { t: T(i), p: P[i][1] });
    }
    pick(4);
  });
})();

/* ---- Unit 9 components (reusable) ---- */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function onVisible(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: .35 });
    io.observe(el);
  }

  /* Lifespan explorer (.u9-life): Erikson (Table 9.2), Piaget (Table 9.3) and the periods of Section 9.3 */
  $$('.u9-life').forEach(function (box) {
    var P = [
      [0, 1, 'Infancy', 'Newborns weigh about 7.5 pounds; reflexes fade by 4–5 months; weight doubles by 6 months and triples by 1 year; object permanence by about 8 months; first word around 12 months. Attachment is the major social milestone.'],
      [1, 3, 'Toddlerhood', 'Combines words at about 18 months; recognizes self in the mirror at 18 months; 50–200 words at 2. Weight has quadrupled by 2, and the brain is 55% of adult size.'],
      [3, 6, 'Early childhood (preschool)', 'Theory of mind develops between 3 and 5; vocabulary up to 1,000 words at 3. The frontal lobes grow rapidly, and by 6 the brain is about 90% of adult size.'],
      [6, 12, 'Middle and late childhood', 'Logical thinking about concrete information; understands past, present and future; follows game rules. Girls’ growth spurt starts at 8–9. Attention spans stay limited until about 11.'],
      [12, 18, 'Adolescence', 'Puberty: menarche around 12–13, spermarche around 13–14. Formal operational thought; cognitive empathy rises (girls ≈13, boys ≈15). The frontal lobes are still maturing.'],
      [18, 26, 'Emerging adulthood', 'From 18 to the mid-20s: an in-between time of identity exploration focused on work and love. It overlaps early adulthood, which the chapter dates from about 20.'],
      [26, 40, 'Early adulthood', 'Physical abilities peak (strength, reaction time, senses, heart). Cognitive abilities stay steady through early and middle adulthood.'],
      [40, 60, 'Middle adulthood', 'Gradual physical decline: skin elasticity, visual acuity and fertility drop; menopause around 50. Crystallized intelligence holds steady or improves.'],
      [60, 86, 'Late adulthood', 'Reaction time, strength and the senses decline; fluid intelligence slows. Friendships fewer but as close or closer (socioemotional selectivity theory).']
    ];
    var E = [[0, 1, 'Trust vs. mistrust'], [1, 3, 'Autonomy vs. shame/doubt'], [3, 7, 'Initiative vs. guilt'], [7, 12, 'Industry vs. inferiority'], [12, 19, 'Identity vs. role confusion'], [19, 30, 'Intimacy vs. isolation'], [30, 65, 'Generativity vs. stagnation'], [65, 200, 'Integrity vs. despair']];
    var G = [[0, 2, 'Sensorimotor'], [2, 7, 'Preoperational'], [7, 11, 'Concrete operational'], [11, 200, 'Formal operational']];
    (function (pn, pt, en, gn) {          /* translated names and notes, if the page's language has them */
      if (pn) P.forEach(function (p, i) { p[2] = pn[i]; p[3] = pt[i]; });
      if (en) E.forEach(function (x, i) { x[2] = en[i]; });
      if (gn) G.forEach(function (x, i) { x[2] = gn[i]; });
    })(psyT('u9.life.names', null), psyT('u9.life.notes', null), psyT('u9.erik', null), psyT('u9.piag', null));
    var mixes = ['42%', '34%', '27%', '21%', '16%', '12%', '9%', '13%', '20%'];
    var band = $('.u9-life-band', box), input = $('input', box), out = $('output', box);
    var segs = P.map(function (p, i) {
      var s = document.createElement('span');
      s.style.flex = (p[1] - p[0]) + ' 1 0';
      s.style.setProperty('--mix', mixes[i]);
      s.textContent = p[1] - p[0] >= 14 ? p[2] : '';
      s.title = p[2];
      band.appendChild(s);
      return s;
    });
    var ticks = document.createElement('div'); ticks.className = 'u9-life-ticks'; ticks.setAttribute('aria-hidden', 'true');
    [0, 6, 12, 18, 40, 60, 85].forEach(function (t) { var s = document.createElement('span'); s.style.left = (t / 86 * 100) + '%'; s.textContent = t === 85 ? '85+' : t; ticks.appendChild(s); });
    band.after(ticks);
    function find(list, a) { for (var i = 0; i < list.length; i++) if (a >= list[i][0] && a < list[i][1]) return i; return list.length - 1; }
    function run() {
      var a = +input.value, pi = find(P, a);
      out.textContent = a === 0 ? psyT('u9.birth', 'Birth') : (a === 1 ? psyT('u9.age1', '1 year') : psyT('u9.age', '{a} years', { a: a })) + (a === 85 ? '+' : '');
      segs.forEach(function (s, i) { s.classList.toggle('on', i === pi); });
      $('.u9-lc-period', box).textContent = P[pi][2];
      $('.u9-lc-erik', box).textContent = E[find(E, a)][2];
      var g = G[find(G, a)][2];
      $('.u9-lc-piag', box).textContent = a >= 20 ? psyT('u9.postformal', '{g} (postformal stage proposed)', { g: g }) : g;
      $('.u9-lc-note', box).innerHTML = '<b>' + P[pi][2] + ':</b> ' + P[pi][3];
    }
    input.addEventListener('input', run);
    run();
  });

  /* Prenatal timeline (.u9-pre): stage descriptions and OpenStax Figure 9.8 labels */
  $$('.u9-pre').forEach(function (box) {
    var M = [
      [1, 1, 'Germinal stage', 'Conception: a sperm fertilizes an egg, forming a one-cell zygote. Its genetic makeup and sex are set. The zygote divides by mitosis: about 100 cells after 5 days.'],
      [2, 2, 'Germinal stage', 'Cells keep dividing and specializing. Fewer than half of zygotes survive the first two weeks. After about 7–10 days (≈150 cells) the mass travels down the fallopian tube toward the uterus.'],
      [3, 8, 'Embryonic stage', 'Implanted in the uterine lining, the organism is an embryo. The placenta forms; head, chest and abdomen take shape; the heart begins to beat; the neural tube forms the brain and spinal cord.'],
      [9, 11, 'Fetal stage', 'At about 9 weeks the embryo becomes a fetus, the size of a kidney bean, and its “tail” disappears. From 9–12 weeks the sex organs begin to differentiate.'],
      [12, 15, 'Fetal stage', 'Week 12: sex organs differentiate (Figure 9.8 label).'],
      [16, 19, 'Fetal stage', 'Week 16: about 4.5 inches long; fingers and toes fully developed; fingerprints visible. The brain nearly doubles in size between weeks 16 and 28.'],
      [20, 23, 'Fetal stage', 'Week 20: hearing begins (Figure 9.8 label).'],
      [24, 27, 'Fetal stage', 'Week 24 (sixth month): up to 1.4 pounds; responds to sounds; lungs begin to develop. Organs have formed enough that a premature baby has a chance to survive.'],
      [28, 31, 'Fetal stage', 'Week 28: the brain grows rapidly (Figure 9.8 label).'],
      [32, 35, 'Fetal stage', 'Week 32: bones fully develop (Figure 9.8 label).'],
      [36, 36, 'Fetal stage', 'Week 36: almost ready for birth, about 6 pounds and 18.5 inches; muscles fully develop.'],
      [37, 39, 'Fetal stage', 'Week 37: all organ systems are developed enough to survive outside the uterus without many of the risks of premature birth. The fetus keeps gaining weight and length.'],
      [40, 40, 'Fetal stage', 'Week 40: full-term development. Very little room to move, and birth is imminent.']
    ];
    (function (mt) { if (mt) M.forEach(function (r, i) { r[2] = mt[i][0]; r[3] = mt[i][1]; }); })(psyT('u9.pre', null));
    var input = $('input', box), out = $('output', box), mark = $('.u9-pre-mark', box);
    var spans = $$('.u9-pre-band span', box);
    function run() {
      var w = +input.value, m = M.filter(function (r) { return w >= r[0] && w <= r[1]; })[0];
      out.textContent = w;
      mark.style.left = ((w - .5) / 40 * 100) + '%';
      spans.forEach(function (s, i) { s.classList.toggle('on', (i === 0 && w <= 2) || (i === 1 && w > 2 && w <= 8) || (i === 2 && w > 8)); });
      $('.u9-pre-stage', box).textContent = m[2] + (w <= 2 ? psyT('u9.wk1', ' · weeks 1–2') : w <= 8 ? psyT('u9.wk2', ' · weeks 3–8') : psyT('u9.wk3', ' · weeks 9–40'));
      $('.u9-pre-text', box).textContent = m[3];
    }
    input.addEventListener('input', run);
    run();
  });

  /* Baillargeon's truck (.u9-truck): the truck rolls along the track in a loop */
  $$('.u9-truck').forEach(function (box) {
    var g = $('.u9-truck-g', box);
    var A = [20, 62], B = [170, 122], C = [560, 122];
    var L1 = Math.hypot(B[0] - A[0], B[1] - A[1]), L2 = C[0] - B[0], L = L1 + L2;
    var ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI;
    function place(d) {
      var x, y, r = 0;
      if (d < L1) { x = A[0] + (B[0] - A[0]) * d / L1; y = A[1] + (B[1] - A[1]) * d / L1; r = ang; }
      else { x = B[0] + (d - L1); y = B[1]; }
      g.setAttribute('transform', 'translate(' + x.toFixed(1) + ',' + y.toFixed(1) + ') rotate(' + r.toFixed(1) + ')');
    }
    if (reduce) { place(L1 + 90); return; }
    var t0 = null, DUR = 3600, PAUSE = 900, raf = null;
    function frame(t) {
      if (!t0) t0 = t;
      var e = (t - t0) % (DUR + PAUSE);
      place(Math.min(e / DUR, 1) * L);
      raf = requestAnimationFrame(frame);
    }
    place(0);
    onVisible(box, function () { raf = requestAnimationFrame(frame); });
    $$('.pill-row button', box).forEach(function (b) { b.addEventListener('click', function () { t0 = null; }); });
  });

  /* Adult trends (.u9-ages): lines draw when scrolled into view */
  $$('.u9-ages').forEach(function (box) {
    if (reduce) return;
    box.classList.add('wait');
    onVisible(box, function () { setTimeout(function () { box.classList.remove('wait'); }, 150); });
  });
})();

/* ---- Unit 10 components (reusable) ---- */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  /* Arousal and performance (.u10-ar): schematic inverted-U curves, OpenStax Figures 10.6 and 10.7 */
  $$('.u10-ar').forEach(function (box) {
    var X0 = 64, X1 = 530, Y0 = 203, H = 160, SD = 22;
    var MU = { opt: 50, easy: 62, hard: 38 };
    function perf(a, mu) { return Math.exp(-Math.pow(a - mu, 2) / (2 * SD * SD)); }
    function X(a) { return X0 + (X1 - X0) * a / 100; }
    function Y(p) { return Y0 - H * p; }
    function path(mu) {
      var d = '';
      for (var a = 0; a <= 100; a += 2) d += (a ? ' L' : 'M') + X(a).toFixed(1) + ' ' + Y(perf(a, mu)).toFixed(1);
      return d;
    }
    ['opt', 'easy', 'hard'].forEach(function (k) { $('.c-' + k, box).setAttribute('d', path(MU[k])); });
    var le = $('.l-easy', box), lh = $('.l-hard', box);
    le.setAttribute('x', X(MU.easy) + 6); le.setAttribute('y', Y(1) - 8);
    lh.setAttribute('x', X(MU.hard) - 6); lh.setAttribute('y', Y(1) - 8); lh.setAttribute('text-anchor', 'end');
    var input = $('input', box), out = $('output', box), read = $('.u10-ar-read', box), xl = $('.u10-ar-x', box);
    function dot(k, a) { var c = $('.d-' + k, box); c.setAttribute('cx', X(a)); c.setAttribute('cy', Y(perf(a, MU[k]))); }
    function run() {
      var a = +input.value, mode = box.getAttribute('data-mode');
      out.textContent = a;
      xl.setAttribute('x1', X(a)); xl.setAttribute('x2', X(a));
      dot('opt', a); dot('easy', a); dot('hard', a);
      var t;
      if (mode === 'opt') {
        t = a <= 30 ? psyT('u10.ar.low', '<b>Underaroused:</b> boredom or apathy, so performance is low. We look for stimulation.')
          : a < 70 ? psyT('u10.ar.opt', '<b>Near the optimal level:</b> moderate arousal, the best performance.')
          : psyT('u10.ar.high', '<b>Overaroused:</b> high anxiety, so performance drops. We try to reduce arousal.');
      } else {
        var e = perf(a, MU.easy), h = perf(a, MU.hard);
        t = Math.abs(e - h) < 0.12 ? psyT('u10.yd.cross', '<b>Here the two curves cross:</b> both tasks are performed about equally well.')
          : e > h ? psyT('u10.yd.easy', '<b>Higher arousal:</b> the easy task is now performed better than the difficult one.')
          : psyT('u10.yd.hard', '<b>Lower arousal:</b> the difficult task is performed better here than at high arousal.');
      }
      read.innerHTML = t;
    }
    input.addEventListener('input', run);
    $$('.pill-row button', box).forEach(function (b) { b.addEventListener('click', function () { setTimeout(run, 0); }); });
    run();
  });

  /* BMI calculator (.u10-bmi): BMI = kg / m^2; categories from Section 10.2 plus the CDC's underweight and healthy ranges */
  $$('.u10-bmi').forEach(function (box) {
    var h = $('.bmi-h', box), w = $('.bmi-w', box), ho = $('.bmi-ho', box), wo = $('.bmi-wo', box);
    var v = $('.bmi-v', box), c = $('.bmi-c', box), mark = $('.bmi-mark', box);
    function run() {
      var cm = +h.value, kg = +w.value, bmi = kg / Math.pow(cm / 100, 2);
      var inch = Math.round(cm / 2.54), ft = Math.floor(inch / 12);
      ho.textContent = cm + ' cm (' + ft + '′' + (inch - ft * 12) + '″)';
      wo.textContent = kg + ' kg (' + Math.round(kg * 2.20462) + ' lb)';
      var r = Math.round(bmi * 10) / 10;
      v.textContent = r.toLocaleString(psyT('u10.locale', 'en-US'), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      c.textContent = r < 18.5 ? psyT('u10.bmi.u', 'Underweight') : r < 25 ? psyT('u10.bmi.n', 'Healthy weight') : r < 30 ? psyT('u10.bmi.o', 'Overweight') : r < 40 ? psyT('u10.bmi.ob', 'Obese') : psyT('u10.bmi.so', 'Severe obesity');
      mark.style.left = (Math.max(15, Math.min(45, bmi)) - 15) / 30 * 100 + '%';
    }
    h.addEventListener('input', run); w.addEventListener('input', run);
    run();
  });
})();

/* ---- Unit 11 components (reusable) ---- */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  /* Rogers's congruence (.u11-cong): the slider sets how much the real and ideal self overlap */
  $$('.u11-cong').forEach(function (box) {
    var input = $('input', box), out = $('output', box), read = $('.u11-cong-read', box);
    var real = $('.u11-c.real', box), ideal = $('.u11-c.ideal', box);
    var lr = $('.u11-lab-real', box), li = $('.u11-lab-ideal', box);
    var R = 82, CX = 220;
    function run() {
      var v = +input.value, d = (1 - v / 100) * 2 * R;   /* distance between centres: 2R = no overlap, 0 = identical */
      real.setAttribute('cx', CX - d / 2); ideal.setAttribute('cx', CX + d / 2);
      var gap = Math.max(d, 70);
      lr.setAttribute('x', CX - gap / 2 - 10); li.setAttribute('x', CX + gap / 2 + 10);
      out.textContent = v + '%';
      read.innerHTML = v >= 70 ? '<b>Congruence:</b> the real self and the ideal self are very similar, so the self-concept is accurate. This brings a greater sense of self-worth and a healthy, productive life.'
        : v >= 35 ? '<b>Partly overlapping:</b> the person you are and the person you would like to be agree only in part.'
        : '<b>Incongruence:</b> a great discrepancy between the real and ideal self, which can lead to maladjustment.';
      input.setAttribute('aria-valuetext', v + '% overlap');
    }
    input.addEventListener('input', run);
    run();
  });

  /* Inkblot generator (.u11-ink): random blobs mirrored across a vertical axis. Not a Rorschach card. */
  $$('.u11-ink').forEach(function (box) {
    var c = $('canvas', box), x = c.getContext('2d'), W = c.width, H = c.height, raf = null;
    function blobs() {
      var a = [], n = 16 + Math.floor(Math.random() * 10);
      for (var i = 0; i < n; i++) {
        var big = i < 5;
        a.push({ x: W * (0.04 + Math.random() * (big ? 0.24 : 0.4)), y: H * (0.14 + Math.random() * 0.72),
                 r: big ? 26 + Math.random() * 34 : 5 + Math.random() * 18, k: Math.random() * 6, w: 2 + Math.floor(Math.random() * 3) });
      }
      return a;
    }
    function draw(bs, t) {
      x.fillStyle = '#FBFAF6'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1E1A22';
      bs.forEach(function (p) {
        var r = p.r * Math.min(1, t * (1.2 - p.r / 120));
        [p.x, W - p.x].forEach(function (cx, side) {
          x.beginPath();
          for (var a = 0; a <= 6.3; a += 0.2) {
            var ang = side ? Math.PI - a : a;
            var rr = r * (0.78 + 0.22 * Math.sin(a * p.w + p.k));
            x.lineTo(cx + Math.cos(ang) * rr, p.y + Math.sin(a) * rr * 0.9);
          }
          x.fill();
        });
      });
    }
    function go() {
      var bs = blobs(), t0 = null;
      if (raf) cancelAnimationFrame(raf);
      if (reduce) { draw(bs, 1); return; }
      function step(ts) { if (t0 === null) t0 = ts; var t = (ts - t0) / 1100; draw(bs, t); raf = t < 1 ? requestAnimationFrame(step) : null; }
      raf = requestAnimationFrame(step);
    }
    $('.u11-ink-new', box).addEventListener('click', go);
    go();
  });
})();

/* ---- Unit 12 components (reusable) ---- */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function mk(tag, attrs, parent, text) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function onVisible(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: .35 });
    io.observe(el);
  }

  /* Asch line-judgment demo (.u12-asch). Lengths are drawn for this guide; the confederates give the same
     wrong answer, as in Asch's critical trials. Three conditions, one factor each (Section 12.4):
     std = unanimous public majority; dis = one confederate gives the right answer;
     priv = the group still answers aloud, but the participant writes their answer down privately. */
  $$('.u12-asch').forEach(function (box) {
    var TRIALS = [
      { x: 120, L: { a: 88, b: 120, c: 150 }, right: 'b', group: 'a' },
      { x: 92, L: { a: 92, b: 132, c: 66 }, right: 'a', group: 'c' },
      { x: 140, L: { a: 108, b: 172, c: 140 }, right: 'c', group: 'a' }
    ];
    var NOTES = {
      std: '<b>Standard trial:</b> all six others agree on a wrong line, and you answer aloud after them.',
      dis: '<b>One dissenter:</b> seat 3 breaks from the majority and gives the correct answer.',
      priv: '<b>Private answer:</b> the others still answer aloud, but you write your answer down where no one can see it.'
    };
    var N = 6;
    var svgL = $('.ln-x', box), lines = { a: $('.ln-a', box), b: $('.ln-b', box), c: $('.ln-c', box) };
    var seats = $$('.u12-seat', box), you = $('.u12-seat.you', box);
    var startBtn = $('.u12-start', box), choose = $$('.choose button[data-k]', box), read = $('.u12-read', box);
    var trialNo = $('.u12-trial', box), note = $('.u12-cond-note', box), conds = $$('.pill-row button[data-cond]', box);
    var cond = 'std', t = 0, timer = null, tally = { conf: 0, ind: 0 };
    function draw() {
      var tr = TRIALS[t];
      svgL.setAttribute('y1', 200 - tr.x);
      ['a', 'b', 'c'].forEach(function (k) { lines[k].setAttribute('y1', 200 - tr.L[k]); });
      trialNo.textContent = 'Trial ' + (t + 1) + ' of ' + TRIALS.length;
    }
    function clear() {
      clearTimeout(timer);
      seats.forEach(function (s) { s.classList.remove('on', 'dis'); var y = $('.say', s); y.textContent = ''; y.classList.remove('secret'); });
      choose.forEach(function (b) { b.disabled = true; });
    }
    function reset() {
      clear(); t = 0; tally = { conf: 0, ind: 0 }; draw();
      startBtn.textContent = 'Start trial';
      note.innerHTML = NOTES[cond];
      read.innerHTML = 'Press <b>Start trial</b>. You are seat 7.';
    }
    function run() {
      clear(); draw();
      var tr = TRIALS[t], i = 0;
      read.innerHTML = 'The other six answer aloud, one at a time…';
      function next() {
        if (i > 0) seats[i - 1].classList.remove('on');
        if (i >= N) {
          you.classList.add('on');
          choose.forEach(function (b) { b.disabled = false; });
          read.innerHTML = cond === 'priv' ? '<b>Your turn.</b> Write down your answer privately: which line matches x?' : '<b>Your turn.</b> Say your answer aloud: which line matches x?';
          choose[0].focus({ preventScroll: true });
          return;
        }
        var s = seats[i], d = cond === 'dis' && i === 2;
        s.classList.add('on'); if (d) s.classList.add('dis');
        $('.say', s).textContent = d ? tr.right : tr.group;
        i++;
        timer = setTimeout(next, reduce ? 150 : 650);
      }
      next();
    }
    choose.forEach(function (b) {
      b.addEventListener('click', function () {
        var tr = TRIALS[t], k = b.getAttribute('data-k'), say = $('.say', you);
        choose.forEach(function (x) { x.disabled = true; });
        if (cond === 'priv') { say.textContent = 'written: ' + k; say.classList.add('secret'); } else say.textContent = k;
        var msg, research = {
          std: 'In Asch’s study, 76% of participants gave the group’s wrong answer at least once.',
          dis: 'With at least one dissenter, Asch found conformity dropped to near zero.',
          priv: 'When responses are private, conformity is less likely (Deutsch &amp; Gerard, 1955), which is why elections use secret ballots.'
        }[cond];
        if (k === tr.group) { tally.conf++; msg = '<b>You matched the group’s wrong answer.</b> Line ' + tr.right + ' is the match. '; }
        else if (k === tr.right) { tally.ind++; msg = '<b>You gave the correct answer.</b> '; }
        else { msg = '<b>Not the group’s answer, and not the match.</b> Line ' + tr.right + ' is the same length as x. '; }
        read.innerHTML = msg + research + ' <span class="muted">(' + tally.ind + ' correct, ' + tally.conf + ' with the group in this condition.)</span>';
        t = (t + 1) % TRIALS.length;
        startBtn.textContent = 'Next trial';
      });
    });
    conds.forEach(function (b) {
      b.addEventListener('click', function () {
        cond = b.getAttribute('data-cond'); box.setAttribute('data-cond', cond);
        conds.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        reset();
      });
    });
    startBtn.addEventListener('click', run);
    reset();
  });

  /* Schematic curves: draw the line when scrolled into view */
  $$('.u12-curve').forEach(function (box) {
    var ln = $('.ln', box);
    if (!ln || !ln.getTotalLength) return;
    var len = Math.ceil(ln.getTotalLength());
    ln.style.setProperty('--len', len); ln.style.strokeDasharray = len;
    onVisible(box, function () { box.classList.add('drawn'); });
  });

  /* Group polarization (.u12-pol): members' starting views; discussion pushes them further the same way */
  $$('.u12-pol').forEach(function (box) {
    var svg = $('svg', box), g = $('.people', svg), mean = $('.mean', svg);
    var input = $('input[type=range]', box), out = $('output', box), read = $('.u12-read', box);
    var btns = $$('.pill-row button', box), dir = 1;
    var START = [0.04, 0.1, 0.16, 0.22, 0.28, 0.34, 0.4];   /* positions on a -1..1 scale, all leaning one way */
    var X0 = 40, X1 = 560, Y = 70;
    function px(v) { return X0 + (v + 1) / 2 * (X1 - X0); }
    var dots = START.map(function (v, i) { return mk('circle', { r: 11, cy: Y + [-18, 0, 18][i % 3], cx: px(v), class: 'person' }, g); });
    function run() {
      var k = +input.value / 100, sum = 0;
      dots.forEach(function (d, i) {
        var v = (START[i] + 0.55 * k) * dir;               /* each view moves further toward the side it already leans to */
        sum += v;
        d.setAttribute('cx', px(v));
      });
      var m = sum / dots.length;
      mean.setAttribute('transform', 'translate(' + px(m) + ' 0)');
      out.textContent = k === 0 ? 'Before discussion' : k < .6 ? 'During discussion' : 'After discussion';
      var side = dir > 0 ? 'favor' : 'opposition';
      read.innerHTML = k === 0 ? '<b>Before:</b> the group leans slightly toward ' + side + '.'
        : '<b>After talking it over:</b> the group’s ' + side + ' is ' + (k < .6 ? 'growing stronger' : 'much stronger than any member started with') + '. Discussion strengthened the original attitude rather than moderating it.';
      input.setAttribute('aria-valuetext', out.textContent);
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        dir = b.getAttribute('data-dir') === 'against' ? -1 : 1;
        btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        run();
      });
    });
    input.addEventListener('input', run);
    run();
  });

  /* Bystanders (.u12-bys): responsibility to act shared across everyone who sees the emergency */
  $$('.u12-bys').forEach(function (box) {
    var g = $('.crowd', box), input = $('input', box), out = $('.u12-n', box), share = $('.u12-share', box), read = $('.u12-read', box);
    var MAX = 20, figs = [], pos = [];
    /* two arcs around the person in distress; the inner arc fills first, from the middle outward */
    for (var i = 0; i < MAX; i++) {
      var row = i < 8 ? 0 : 1, j = row ? i - 8 : i, cnt = row ? 12 : 8, f = j / (cnt - 1);
      var ang = Math.PI * (1.1 + .8 * f), r = row ? 182 : 112;
      pos.push({ row: row, d: Math.abs(f - .5), x: 300 + Math.cos(ang) * r * 1.3, y: 205 + Math.sin(ang) * r * .8 });
    }
    pos.sort(function (a, b) { return a.row - b.row || a.d - b.d; });
    pos.forEach(function (q) {
      var g1 = mk('g', { class: 'by', transform: 'translate(' + q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ')' }, g);
      mk('circle', { cx: 0, cy: -16, r: 7 }, g1);
      mk('path', { d: 'M-9 10 Q-9 -6 0 -6 Q9 -6 9 10 Z' }, g1);
      figs.push(g1);
    });
    function run() {
      var n = +input.value;
      figs.forEach(function (f, i) { f.style.opacity = i < n ? 1 : 0; });
      out.textContent = n === 1 ? '1 witness' : n + ' witnesses';
      var pct = 100 / n;
      share.style.setProperty('--w', pct + '%');
      $('output', share).textContent = (pct >= 10 ? Math.round(pct) : pct.toFixed(1)) + '%';
      read.innerHTML = n === 1 ? '<b>Alone:</b> all of the responsibility to help falls on you.'
        : '<b>' + n + ' witnesses:</b> each may assume someone else has already called for help, so each feels only about 1/' + n + ' of the responsibility.';
      input.setAttribute('aria-valuetext', out.textContent);
    }
    input.addEventListener('input', run);
    run();
  });

  /* Sternberg's triangular theory (.u12-love): pick components, see the type of love */
  $$('.u12-love').forEach(function (box) {
    var TYPES = {
      '': ['No love', 'None of the three components is present.'],
      'i': ['Liking', 'Intimacy, but no passion or commitment.'],
      'p': ['Infatuation', 'Passion without intimacy or commitment.'],
      'c': ['Empty love', 'Commitment without intimacy or passion.'],
      'ip': ['Romantic love', 'Passion and intimacy, but no commitment.'],
      'ic': ['Companionate love', 'Intimacy and commitment but no passion: characteristic of close friendships and family relationships.'],
      'pc': ['Fatuous love', 'Passion and commitment, but no intimacy, such as a long-term sexual love affair.'],
      'ipc': ['Consummate love', 'All three components. Sternberg describes this as a healthy relationship.']
    };
    var btns = $$('.u12-comp button', box), h = $('.res h4', box), p = $('.res p', box);
    var parts = $$('[data-on]', box), labels = $$('[data-type]', box);
    var on = { i: true, p: true, c: true };
    function key() { return ['i', 'p', 'c'].filter(function (k) { return on[k]; }).join(''); }
    function run() {
      var k = key();
      btns.forEach(function (b) { b.setAttribute('aria-pressed', on[b.getAttribute('data-c')] ? 'true' : 'false'); });
      /* light every part whose components are all switched on: corners, sides, then the fill */
      parts.forEach(function (el) {
        var need = el.getAttribute('data-on').split('');
        el.classList.toggle('on', need.every(function (x) { return on[x]; }));
      });
      labels.forEach(function (el) { el.classList.toggle('is-type', el.getAttribute('data-type') === k); });
      h.textContent = TYPES[k][0]; p.textContent = TYPES[k][1];
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { var c = b.getAttribute('data-c'); on[c] = !on[c]; run(); }); });
    $$('[data-pick]', box).forEach(function (el) {
      function pick() { var k = el.getAttribute('data-pick'); on = { i: k.indexOf('i') > -1, p: k.indexOf('p') > -1, c: k.indexOf('c') > -1 }; run(); }
      el.addEventListener('click', pick);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    run();
  });

  /* Social exchange balance (.u12-scale) */
  $$('.u12-scale').forEach(function (box) {
    var b = $('.in-b', box), c = $('.in-c', box), ob = $('.out-b', box), oc = $('.out-c', box);
    var beam = $('.beam', box), panL = $('.pan-l', box), panR = $('.pan-r', box), wL = $('.w-l', box), wR = $('.w-r', box), read = $('.u12-read', box);
    var CX = 260, CY = 70, ARM = 170;
    function weights(g, n, cls) {
      while (g.firstChild) g.removeChild(g.firstChild);
      for (var i = 0; i < n; i++) mk('rect', { x: -44 + (i % 5) * 18, y: -14 - Math.floor(i / 5) * 14, width: 15, height: 12, rx: 2, class: cls }, g);
    }
    var cur = null, raf = null;
    function place(ang) {                                   /* beam and pans move as one; pans hang straight down */
      var rad = ang * Math.PI / 180;
      beam.setAttribute('transform', 'rotate(' + ang.toFixed(2) + ' ' + CX + ' ' + CY + ')');
      panL.setAttribute('transform', 'translate(' + (CX - ARM * Math.cos(rad)).toFixed(1) + ' ' + (CY - ARM * Math.sin(rad)).toFixed(1) + ')');
      panR.setAttribute('transform', 'translate(' + (CX + ARM * Math.cos(rad)).toFixed(1) + ' ' + (CY + ARM * Math.sin(rad)).toFixed(1) + ')');
    }
    function run() {
      var vb = +b.value, vc = +c.value, diff = vb - vc;
      var target = Math.max(-14, Math.min(14, -diff * 2.4));  /* heavier side goes down */
      weights(wL, vb, 'w-b'); weights(wR, vc, 'w-c');
      ob.textContent = vb; oc.textContent = vc;
      read.innerHTML = diff > 1 ? '<b>Benefits outweigh costs:</b> the kind of relationship people typically maintain.'
        : diff >= -1 ? '<b>Costs and benefits are nearly equal:</b> people prefer more benefits than costs, or nearly equal ones, so this is usually acceptable.'
        : '<b>Costs outweigh benefits:</b> most people are dissatisfied with a social exchange like this.';
      if (raf) cancelAnimationFrame(raf);
      if (cur === null || reduce) { cur = target; place(cur); return; }
      var from = cur, t0 = null;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / 450), e = 1 - Math.pow(1 - p, 3);
        cur = from + (target - from) * e; place(cur);
        raf = p < 1 ? requestAnimationFrame(step) : null;
      }
      raf = requestAnimationFrame(step);
    }
    [b, c].forEach(function (x) { x.addEventListener('input', run); });
    run();
  });
})();

/* ---- Unit 14 components (reusable) ---- */
/* Checklist total (.u14-srrs-fig): sums data-lcu of the ticked boxes */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.u14-srrs-fig'), function (box) {
    var boxes = Array.prototype.slice.call(box.querySelectorAll('input[type="checkbox"][data-lcu]'));
    var out = box.querySelector('.u14-srrs-sum'), cnt = box.querySelector('.u14-srrs-cnt');
    var reset = box.querySelector('.u14-srrs-reset');
    function run() {
      var sum = 0, n = 0;
      boxes.forEach(function (b) { if (b.checked) { sum += +b.getAttribute('data-lcu'); n++; } });
      if (out) out.textContent = sum;
      if (cnt) cnt.textContent = n + (n === 1 ? ' event' : ' events');
    }
    boxes.forEach(function (b) { b.addEventListener('change', run); });
    if (reset) reset.addEventListener('click', function () { boxes.forEach(function (b) { b.checked = false; }); run(); });
    run();
  });
})();

/* ---- Unit 15 components (reusable) ---- */
/* Diathesis-stress explorer (.u15-ds): schematic. Stress needed = K / diathesis, so the two are inversely
   proportional (Zuckerman, 1999, as described in Section 15.3); with no diathesis, no stress is enough. */
(function () {
  var K = 20, X0 = 44, X1 = 304, Y0 = 204, Y1 = 20; /* plot box: diathesis 0..10 across, stress 0..10 up */
  function px(d) { return X0 + (X1 - X0) * d / 10; }
  function py(s) { return Y0 - (Y0 - Y1) * s / 10; }
  Array.prototype.forEach.call(document.querySelectorAll('.u15-ds'), function (box) {
    var dIn = box.querySelector('input[name="d"]'), sIn = box.querySelector('input[name="s"]');
    var dOut = box.querySelector('output[for="' + dIn.id + '"]'), sOut = box.querySelector('output[for="' + sIn.id + '"]');
    var me = box.querySelector('.me'), out = box.querySelector('.u15-ds-out');
    var crv = box.querySelector('.crv'), zone = box.querySelector('.zone');
    /* draw the threshold curve and the shaded "disorder" zone above it */
    var pts = [];
    for (var d = 2; d <= 10.001; d += 0.25) pts.push([px(d), py(K / d)]);
    var line = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
    crv.setAttribute('d', line);
    zone.setAttribute('d', line + ' L' + px(10) + ' ' + py(10) + ' L' + px(2) + ' ' + py(10) + ' Z');
    var words = ['none', 'very low', 'very low', 'low', 'low', 'moderate', 'moderate', 'high', 'high', 'very high', 'very high'];
    function run() {
      var d = +dIn.value, s = +sIn.value;
      var need = d > 0 ? K / d : Infinity;
      var hit = s >= need - 1e-9;
      dOut.textContent = words[d]; sOut.textContent = words[s];
      me.setAttribute('cx', px(d)); me.setAttribute('cy', py(s));
      me.classList.toggle('hit', hit); out.classList.toggle('hit', hit);
      var needTxt = need > 10 ? 'more stress than this scale shows' : (Math.round(need * 10) / 10) + ' on the stress scale';
      if (d === 0) out.innerHTML = '<b>No diathesis:</b> in this model, no amount of stress produces the disorder. Both ingredients are necessary.';
      else if (hit) out.innerHTML = '<b>Disorder likely.</b> With this predisposition, about ' + needTxt + ' is enough, and the stress present meets it.';
      else out.innerHTML = '<b>Disorder unlikely for now.</b> This predisposition needs about ' + needTxt + '; raise the diathesis and less stress is needed.';
    }
    [dIn, sIn].forEach(function (x) { x.addEventListener('input', run); });
    run();
  });
})();

/* Four-step cycle (.u15-cyc): one node lit at a time, with play / pause / step; the arc leaving it is lit */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('.u15-cyc'), function (box) {
    var nodes = Array.prototype.slice.call(box.querySelectorAll('.cy-node'));
    var arcs = Array.prototype.slice.call(box.querySelectorAll('.cy-arc'));
    var say = box.querySelector('.chain-say');
    var bPlay = box.querySelector('.ch-play'), bPrev = box.querySelector('.ch-prev'), bNext = box.querySelector('.ch-next');
    var i = 0, timer = null;
    function show(k) {
      i = (k + nodes.length) % nodes.length;
      nodes.forEach(function (n, j) { n.classList.toggle('on', j === i); n.classList.toggle('done', j < i); });
      arcs.forEach(function (a, j) { a.classList.toggle('on', j === i); });
      if (say) say.innerHTML = '<b>Step ' + (i + 1) + ' of ' + nodes.length + ':</b> ' + nodes[i].getAttribute('data-say');
    }
    function stop() { clearInterval(timer); timer = null; if (bPlay) bPlay.textContent = 'Play'; }
    function play() { stop(); timer = setInterval(function () { show(i + 1); }, 2800); if (bPlay) bPlay.textContent = 'Pause'; }
    if (bPlay) bPlay.addEventListener('click', function () { timer ? stop() : play(); });
    if (bPrev) bPrev.addEventListener('click', function () { stop(); show(i - 1); });
    if (bNext) bNext.addEventListener('click', function () { stop(); show(i + 1); });
    nodes.forEach(function (n, j) {
      n.addEventListener('click', function () { stop(); show(j); });
      n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stop(); show(j); } });
    });
    show(0);
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: .4 });
      io.observe(box);
    }
  });
})();

/* Language switch (a.lang-btn): opens the same page in the other language, at the section being read */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('a.lang-btn'), function (a) {
    a.addEventListener('click', function () {
      var base = a.getAttribute('href').split('#')[0];
      var cur = document.querySelector('.toc a.active');
      var hash = cur ? cur.getAttribute('href') : location.hash;
      if (hash && hash.charAt(0) === '#') a.setAttribute('href', base + hash);
    });
  });
})();
