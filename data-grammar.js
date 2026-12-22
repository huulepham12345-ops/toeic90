/* TOEIC 90 – 24 chuyên đề ngữ pháp trọng tâm (giải thích ngắn, ví dụ, bẫy, quiz) */
window.TD = window.TD || {};
TD.grammar = [
  {
    id: 1, title: 'Từ loại & Word forms (1)', tag: 'word-form',
    goal: 'Nhận diện nhanh danh từ – tính từ – trạng từ – động từ nhờ vị trí và hậu tố.',
    explain: [
      'Trong Part 5, câu hỏi word form chiếm tỉ lệ lớn. Hãy xác định chỗ trống cần loại từ nào TRƯỚC khi nhìn đáp án.',
      'Sau mạo từ (a/an/the), tính từ sở hữu (my/their), giới từ (of/in/for) → thường là DANH TỪ.',
      'Trước danh từ → TÍNH TỪ. Bổ nghĩa cho động từ, tính từ hoặc đứng đầu câu → TRẠNG TỪ.',
      'Sau "to" (trừ "to" là giới từ), sau modal (can/should/will) → ĐỘNG TỪ NGUYÊN MẪU.',
      'Hậu tố thường gặp: danh từ -tion, -ment, -ness, -ity, -ance/-ence, -ship; tính từ -able, -ive, -ful, -al, -ous, -ic; trạng từ -ly.'
    ],
    examples: [
      ['The manager was impressed by her ___ in handling the project.', 'Giám đốc ấn tượng với sự hiệu quả của cô ấy khi xử lý dự án. (efficiency – sau giới từ "by" + sở hữu → danh từ)'],
      ['All employees must wear ___ clothing in the factory.', 'Tất cả nhân viên phải mặc quần áo bảo hộ trong nhà máy. (protective – trước danh từ → tính từ)'],
      ['The new system works ___ and saves time.', 'Hệ thống mới hoạt động hiệu quả và tiết kiệm thời gian. (efficiently – bổ nghĩa cho động từ works)']
    ],
    traps: [
      'Đừng chọn trạng từ chỉ vì thấy đuôi -ly: friendly, costly, likely, timely là TÍNH TỪ.',
      'Sau động từ "be" và các động từ nối (seem, appear, become, remain, look, feel) → TÍNH TỪ, không phải trạng từ.',
      'Cẩn thận cặp dễ nhầm: economic (thuộc kinh tế) – economical (tiết kiệm); considerable (đáng kể) – considerate (chu đáo).'
    ],
    quiz: [
      { q: 'The company reported a significant ___ in profits last quarter.', opts: ['increase', 'increased', 'increasing', 'increasingly'], a: 0, e: 'Sau tính từ "significant" cần danh từ → increase.' },
      { q: 'Please read the instructions ___ before using the machine.', opts: ['care', 'careful', 'carefully', 'carefulness'], a: 2, e: 'Bổ nghĩa cho động từ "read" cần trạng từ → carefully.' },
      { q: 'The ___ of the new product will take place next month.', opts: ['introduce', 'introduction', 'introductory', 'introduced'], a: 1, e: 'Sau mạo từ "The" và trước "of" cần danh từ → introduction.' }
    ]
  },
  {
    id: 2, title: 'Thì hiện tại đơn vs hiện tại tiếp diễn', tag: 'tense',
    goal: 'Phân biệt thói quen/lịch trình với hành động đang diễn ra hoặc kế hoạch đã sắp xếp.',
    explain: [
      'Hiện tại đơn: thói quen, sự thật, lịch trình cố định (The train leaves at 8). Dấu hiệu: every day, usually, always, on Mondays.',
      'Hiện tại tiếp diễn: đang xảy ra lúc nói (now, at the moment, currently) hoặc kế hoạch tương lai đã chắc chắn (We are meeting the client tomorrow).',
      'Chủ ngữ số ít (he/she/it/danh từ không đếm được) thêm -s/-es ở hiện tại đơn.',
      'Động từ trạng thái (know, believe, belong, contain, seem, cost) thường KHÔNG dùng ở tiếp diễn.'
    ],
    examples: [
      ['The sales team ___ a new product at the moment.', 'Đội bán hàng đang thử nghiệm sản phẩm mới. (is testing – at the moment)'],
      ['Our office ___ at 8:30 every morning.', 'Văn phòng mở cửa lúc 8:30 mỗi sáng. (opens – thói quen, lịch trình)'],
      ['Ms. Lee ___ the branch manager next Monday.', 'Bà Lee sẽ gặp giám đốc chi nhánh vào thứ Hai tới. (is meeting – kế hoạch đã sắp xếp)']
    ],
    traps: [
      'Câu có "every day / usually / on + ngày" → ưu tiên hiện tại đơn.',
      'Chủ ngữ đứng xa động từ: "The list of items ___ on the desk" → động từ chia theo "list" (số ít → is).',
      'Sau "currently / this week / these days" thường là tiếp diễn.'
    ],
    quiz: [
      { q: 'The accounting department ___ the monthly report right now.', opts: ['prepares', 'prepare', 'is preparing', 'has prepared'], a: 2, e: '"right now" → hiện tại tiếp diễn, chủ ngữ số ít → is preparing.' },
      { q: 'The shuttle bus ___ the airport every hour on the hour.', opts: ['is leaving', 'leaves', 'has left', 'will leave'], a: 1, e: 'Lịch trình cố định → hiện tại đơn → leaves.' },
      { q: 'We ___ with the supplier in Tokyo next Thursday.', opts: ['meet', 'are meeting', 'met', 'have met'], a: 1, e: 'Kế hoạch đã sắp xếp trong tương lai → are meeting.' }
    ]
  },
  {
    id: 3, title: 'Hiện tại hoàn thành vs quá khứ đơn', tag: 'tense',
    goal: 'Dùng đúng thì khi có mốc thời gian hoặc hành động còn ảnh hưởng tới hiện tại.',
    explain: [
      'Quá khứ đơn: hành động đã kết thúc tại thời điểm xác định trong quá khứ. Dấu hiệu: yesterday, last week, in 2020, ago, when.',
      'Hiện tại hoàn thành (have/has + V3): hành động bắt đầu trong quá khứ và còn liên quan tới hiện tại; hoặc trải nghiệm. Dấu hiệu: since, for, already, yet, just, ever, never, recently, so far.',
      'Chú ý: "this morning" đi với quá khứ đơn nếu buổi sáng đã qua; "today" có thể đi với cả hai tùy ngữ cảnh.',
      'Cấu trúc bị động: S + have/has been + V3 (hiện tại hoàn thành bị động).'
    ],
    examples: [
      ['The company ___ a new branch in Hanoi last year.', 'Công ty đã mở một chi nhánh mới ở Hà Nội năm ngoái. (opened – last year)'],
      ['We ___ with this supplier since 2019.', 'Chúng tôi đã làm việc với nhà cung cấp này từ năm 2019. (have worked – since)'],
      ['All the documents ___ already been signed.', 'Tất cả tài liệu đã được ký rồi. (have – câu bị động hiện tại hoàn thành)']
    ],
    traps: [
      'Có "since + mốc" hoặc "for + khoảng" → thường là hiện tại hoàn thành (hoặc hiện tại hoàn thành tiếp diễn).',
      'Không dùng hiện tại hoàn thành với "yesterday, ago, last..., in 1999".',
      'Sau "This is the first time..." thường dùng hiện tại hoàn thành: This is the first time I have used this software.'
    ],
    quiz: [
      { q: 'Ms. Park ___ the marketing team for over five years.', opts: ['leads', 'led', 'has led', 'is leading'], a: 2, e: '"for over five years" → hiện tại hoàn thành → has led.' },
      { q: 'The shipment ___ at the warehouse two days ago.', opts: ['arrives', 'has arrived', 'arrived', 'was arriving'], a: 2, e: '"two days ago" → quá khứ đơn → arrived.' },
      { q: 'The new policy ___ yet, so please wait for the official email.', opts: ['has not announced', 'has not been announced', 'did not announce', 'was not announcing'], a: 1, e: 'Chính sách được công bố (bị động) và có "yet" → has not been announced.' }
    ]
  },
  {
    id: 4, title: 'Câu bị động (Passive voice)', tag: 'passive',
    goal: 'Nhận biết khi nào dùng be + V3 và chia đúng thì của "be".',
    explain: [
      'Chủ động: S + V + O. Bị động: S + be + V3 (+ by O). Chủ ngữ bị động chính là tân ngữ cũ.',
      'Chia thì ở "be": is/are (hiện tại đơn), was/were (quá khứ đơn), will be (tương lai), has/have been (HTHT), is being (tiếp diễn), must be / should be (modal).',
      'Dấu hiệu: sau chỗ trống có V3 hoặc "by + người", hoặc câu không có tân ngữ rõ ràng.',
      'Một số động từ có 2 tân ngữ: "send/give/offer + người + vật" → bị động có thể bắt đầu bằng người hoặc vật.'
    ],
    examples: [
      ['The annual report ___ by the finance team every March.', 'Báo cáo thường niên được nhóm tài chính lập mỗi tháng Ba. (is prepared)'],
      ['The road ___ because of heavy snow last night.', 'Con đường đã bị đóng vì tuyết rơi dày tối qua. (was closed)'],
      ['All applications must ___ before Friday.', 'Tất cả đơn đăng ký phải được nộp trước thứ Sáu. (be submitted)']
    ],
    traps: [
      'Sau modal (must/should/can/will) dùng "be + V3", không dùng "is/are".',
      'Phân biệt "interesting" (chủ động, tính từ) và "interested" (bị động, cảm xúc): The presentation was interesting. I was interested in it.',
      'Chủ ngữ số nhiều/số ít quyết định is/are, was/were.'
    ],
    quiz: [
      { q: 'The new safety rules ___ at tomorrow\'s meeting.', opts: ['will discuss', 'will be discussed', 'are discussing', 'have discussed'], a: 1, e: 'Quy định được thảo luận (bị động), tương lai → will be discussed.' },
      { q: 'The invoice ___ to the wrong address yesterday.', opts: ['sent', 'was sent', 'is sent', 'has sent'], a: 1, e: 'Hóa đơn được gửi (bị động), yesterday → was sent.' },
      { q: 'Employees should ___ their ID cards at all times.', opts: ['wear', 'be worn', 'wearing', 'be wearing'], a: 0, e: 'Câu chủ động (nhân viên đeo thẻ) sau should → wear.' }
    ]
  },
  {
    id: 5, title: 'Sự hòa hợp chủ ngữ – động từ', tag: 'agreement',
    goal: 'Tìm đúng chủ ngữ thật sự để chia động từ, kể cả khi bị ngăn cách bởi cụm giới từ.',
    explain: [
      'Chủ ngữ số ít → động từ số ít (thêm -s ở hiện tại đơn); chủ ngữ số nhiều → động từ nguyên mẫu.',
      'Cụm giới từ đứng giữa chủ ngữ và động từ KHÔNG làm thay đổi số: The list of items is...; The boxes on the shelf are...',
      'Các từ "each, every, everyone, everybody, someone, anything, news, information, equipment, furniture, advice" đi với động từ số ít.',
      'Cấu trúc "A as well as B", "A together with B", "A along with B": động từ chia theo A.',
      'Cấu trúc "There is/are + danh từ": chia theo danh từ đứng sau.',
      '"A number of + N số nhiều" → động từ số nhiều; "The number of + N số nhiều" → động từ số ít.'
    ],
    examples: [
      ['The report on the new products ___ on your desk.', 'Báo cáo về các sản phẩm mới đang ở trên bàn của bạn. (is – chủ ngữ là report)'],
      ['The manager, together with his assistants, ___ the proposal.', 'Giám đốc cùng với các trợ lý đã phê duyệt đề xuất. (has approved – chia theo manager)'],
      ['The number of applicants ___ by 20 percent this year.', 'Số lượng ứng viên đã tăng 20% trong năm nay. (has increased – the number of → số ít)']
    ],
    traps: [
      'Đừng nhìn danh từ đứng ngay trước chỗ trống; hãy gạch bỏ cụm giới từ để tìm chủ ngữ chính.',
      '"The number of" ≠ "A number of".',
      'Mệnh đề quan hệ đứng giữa cũng có thể đánh lạc hướng: The employees who work in this office are...'
    ],
    quiz: [
      { q: 'The information in these files ___ confidential.', opts: ['is', 'are', 'have', 'were'], a: 0, e: 'Chủ ngữ chính là "information" (không đếm được, số ít) → is.' },
      { q: 'A number of customers ___ about the slow delivery.', opts: ['has complained', 'have complained', 'is complaining', 'complains'], a: 1, e: '"A number of + danh từ số nhiều" → động từ số nhiều → have complained.' },
      { q: 'Each of the participants ___ a name badge at the entrance.', opts: ['receive', 'receives', 'are receiving', 'have received'], a: 1, e: '"Each of..." → động từ số ít → receives.' }
    ]
  },
  {
    id: 6, title: 'Mệnh đề quan hệ (Relative clauses)', tag: 'relative',
    goal: 'Chọn đúng đại từ quan hệ và rút gọn mệnh đề quan hệ.',
    explain: [
      'who: chỉ người, làm chủ ngữ/tân ngữ. which: chỉ vật. that: thay cho who/which trong mệnh đề xác định. whose + danh từ: sở hữu. where: nơi chốn; when: thời gian; why: lý do.',
      'Mệnh đề xác định (không có dấu phẩy): cần thiết để hiểu nghĩa câu. Mệnh đề không xác định (có dấu phẩy): không dùng "that".',
      'Rút gọn chủ động: V-ing (The man who is standing → The man standing). Rút gọn bị động: V3 (The report which was written → The report written).',
      'Sau "the first/second/only/superlative" thường dùng "that" (hoặc bỏ trống) làm tân ngữ.'
    ],
    examples: [
      ['The candidate ___ we interviewed yesterday has excellent skills.', 'Ứng viên mà chúng tôi phỏng vấn hôm qua có kỹ năng xuất sắc. (whom/that/bỏ trống – tân ngữ chỉ người)'],
      ['The company ___ headquarters are in Seoul is expanding.', 'Công ty có trụ sở tại Seoul đang mở rộng. (whose + danh từ)'],
      ['The package ___ to your office last week has arrived.', 'Kiện hàng được gửi đến văn phòng bạn tuần trước đã đến. (sent – rút gọn bị động)']
    ],
    traps: [
      'Nhìn danh từ ngay trước chỗ trống thuộc người hay vật, và chỗ trống làm chủ ngữ hay tân ngữ.',
      'Sau "whose" phải có danh từ: whose car, whose office...',
      'Có dấu phẩy trước chỗ trống → không chọn "that".'
    ],
    quiz: [
      { q: 'The technician ___ repaired our printer was very helpful.', opts: ['which', 'who', 'whose', 'where'], a: 1, e: 'Thay cho "technician" (người), làm chủ ngữ → who.' },
      { q: 'The hotel ___ we stayed last summer has been renovated.', opts: ['which', 'that', 'where', 'who'], a: 2, e: 'Thay cho nơi chốn "the hotel" → where.' },
      { q: 'All the documents ___ by the legal team must be reviewed.', opts: ['preparing', 'prepared', 'prepare', 'to prepare'], a: 1, e: 'Rút gọn bị động: tài liệu được chuẩn bị → prepared.' }
    ]
  },
  {
    id: 7, title: 'Giới từ (Prepositions)', tag: 'preposition',
    goal: 'Nắm các cụm giới từ thời gian – nơi chốn và cụm cố định hay xuất hiện trong TOEIC.',
    explain: [
      'Thời gian: in + tháng/năm/mùa/buổi (in May, in 2026, in the morning); on + ngày/thứ/ngày lễ (on Monday, on May 5); at + giờ (at 9 a.m., at noon, at night).',
      'Nơi chốn: in (bên trong/khu vực lớn), on (bề mặt), at (điểm cụ thể).',
      'Cụm cố định: responsible for, interested in, depend on, apply for, succeed in, take part in, in charge of, due to, according to, in addition to, instead of.',
      'By + thời hạn = trước/chậm nhất là; until = cho đến khi; during + danh từ; while + mệnh đề; from...to...; between...and...'
    ],
    examples: [
      ['The workshop will be held ___ Friday afternoon.', 'Buổi hội thảo sẽ được tổ chức vào chiều thứ Sáu. (on – có ngày/thứ)'],
      ['Ms. Kim is responsible ___ training new staff.', 'Cô Kim chịu trách nhiệm đào tạo nhân viên mới. (for – responsible for)'],
      ['Please submit the form ___ the end of the month.', 'Vui lòng nộp biểu mẫu trước cuối tháng. (by)']
    ],
    traps: [
      'Không nhầm "during" (+ N) và "while" (+ S + V).',
      '"On time" = đúng giờ; "in time" = kịp lúc; "at the moment" = ngay lúc này.',
      'Sau giới từ, động từ phải ở dạng V-ing: interested in working, instead of going.'
    ],
    quiz: [
      { q: 'The conference will take place ___ March 15.', opts: ['in', 'on', 'at', 'to'], a: 1, e: 'Có ngày cụ thể → on.' },
      { q: 'All employees are required to attend the safety training ___ Friday.', opts: ['in', 'at', 'on', 'by'], a: 2, e: 'Có thứ trong tuần → on.' },
      { q: 'The new manager is in charge ___ the entire sales team.', opts: ['for', 'of', 'with', 'to'], a: 1, e: 'Cụm cố định: in charge of.' }
    ]
  },
  {
    id: 8, title: 'Liên từ & từ nối (Conjunctions & connectors)', tag: 'conjunction',
    goal: 'Nối ý đúng logic: nguyên nhân – kết quả – tương phản – bổ sung.',
    explain: [
      'Nguyên nhân: because + mệnh đề; because of / due to / owing to + danh từ/cụm danh từ.',
      'Tương phản: although / even though / though + mệnh đề; despite / in spite of + danh từ/V-ing; however / nevertheless + dấu phẩy.',
      'Kết quả: so + mệnh đề; therefore / as a result / consequently + dấu phẩy.',
      'Bổ sung: and, besides, moreover, furthermore, in addition (to + N). Lựa chọn: or, either...or, neither...nor.',
      'Mục đích: so that / in order that + mệnh đề; so as to / in order to + V.'
    ],
    examples: [
      ['___ the heavy rain, the outdoor event was canceled.', 'Do mưa lớn, sự kiện ngoài trời đã bị hủy. (Despite / Because of – cần danh từ; nghĩa phù hợp: Because of/ Due to)'],
      ['The manager approved the request ___ the budget was tight.', 'Giám đốc đã duyệt yêu cầu dù ngân sách eo hẹp. (although/even though + mệnh đề)'],
      ['Sales were low; ___, the company decided to change its strategy.', 'Doanh số thấp; do đó, công ty quyết định thay đổi chiến lược. (therefore)']
    ],
    traps: [
      'Sau "despite / in spite of / because of / due to" phải là danh từ, cụm danh từ hoặc V-ing, KHÔNG có mệnh đề S+V.',
      'Sau "although / though / even though / because" phải là mệnh đề S+V.',
      '"However" đứng đầu câu hoặc sau dấu chấm phẩy, theo sau bởi dấu phẩy.'
    ],
    quiz: [
      { q: '___ the bad weather, all flights departed on time.', opts: ['Although', 'Despite', 'Because', 'However'], a: 1, e: 'Sau chỗ trống là cụm danh từ "the bad weather" → Despite.' },
      { q: 'The meeting was postponed ___ the director was out of the country.', opts: ['because of', 'due to', 'because', 'despite'], a: 2, e: 'Sau chỗ trống là mệnh đề S+V → because.' },
      { q: 'The new employee is hardworking; ___, she is always willing to help.', opts: ['however', 'moreover', 'although', 'despite'], a: 1, e: 'Bổ sung ý tích cực → moreover.' }
    ]
  },
  {
    id: 9, title: 'Câu điều kiện (Conditionals)', tag: 'conditional',
    goal: 'Chọn đúng dạng động từ cho điều kiện loại 1, 2 và câu ước/đề nghị lịch sự.',
    explain: [
      'Loại 1 (có thể xảy ra): If + S + V(hiện tại đơn), S + will/can/may + V. Ví dụ: If you need help, please call me.',
      'Loại 2 (không có thật ở hiện tại): If + S + V(quá khứ đơn), S + would/could + V. Lưu ý: "be" dùng "were" cho mọi ngôi.',
      'Câu đề nghị lịch sự: Would it be possible to...? / Would you mind + V-ing...? / Could you please...?',
      'Đảo ngữ trang trọng: Should you have any questions, please contact us. (= If you have any questions...)'
    ],
    examples: [
      ['If the order ___ today, we will deliver it tomorrow.', 'Nếu đơn hàng được đặt hôm nay, chúng tôi sẽ giao vào ngày mai. (is placed – loại 1, bị động)'],
      ['If I ___ you, I would accept the job offer.', 'Nếu tôi là bạn, tôi sẽ nhận lời mời làm việc. (were – loại 2)'],
      ['___ you need any assistance, please dial 0 for the front desk.', 'Nếu bạn cần hỗ trợ, vui lòng bấm số 0 để gọi lễ tân. (Should – đảo ngữ lịch sự)']
    ],
    traps: [
      'Không dùng "will" trong mệnh đề "If" của loại 1.',
      'Loại 2 dùng "were" cho tất cả các ngôi (If he were here...).',
      'Phân biệt "if" (nếu) và "whether" (liệu có... hay không) sau các động từ như ask, wonder, know.'
    ],
    quiz: [
      { q: 'If the package ___ before noon, it will be shipped today.', opts: ['arrives', 'will arrive', 'arrived', 'would arrive'], a: 0, e: 'Điều kiện loại 1: mệnh đề If dùng hiện tại đơn → arrives.' },
      { q: 'If I had more time, I ___ the training course.', opts: ['will attend', 'would attend', 'attend', 'have attended'], a: 1, e: 'Điều kiện loại 2: would + V → would attend.' },
      { q: '___ you require further information, please contact our customer service.', opts: ['Would', 'Should', 'Were', 'Had'], a: 1, e: 'Đảo ngữ loại 1 trang trọng: Should you require...' }
    ]
  },
  {
    id: 10, title: 'So sánh (Comparisons)', tag: 'comparison',
    goal: 'Dùng đúng so sánh hơn, so sánh nhất, so sánh bằng và cấu trúc nhấn mạnh.',
    explain: [
      'So sánh hơn: tính từ ngắn + -er + than; tính từ dài: more + adj + than. Bất quy tắc: good → better → best; bad → worse → worst; far → farther/further.',
      'So sánh nhất: the + adj-est / the most + adj. Dùng "in" cho nhóm/nơi chốn, "of" cho tập hợp.',
      'So sánh bằng: as + adj/adv + as; not as/so ... as. Nhấn mạnh: much/far/a lot + so sánh hơn.',
      'Cấu trúc hay gặp: The + so sánh hơn..., the + so sánh hơn... (Càng... càng...); one of the + so sánh nhất + N số nhiều.'
    ],
    examples: [
      ['This year\'s profits are ___ higher than last year\'s.', 'Lợi nhuận năm nay cao hơn đáng kể so với năm ngoái. (much/far – nhấn mạnh so sánh hơn)'],
      ['The new printer is ___ efficient model in our office.', 'Máy in mới là mẫu hiệu quả nhất trong văn phòng. (the most – so sánh nhất tính từ dài)'],
      ['The ___ you practice, the more confident you become.', 'Bạn càng luyện tập nhiều, bạn càng tự tin hơn. (more – cấu trúc càng... càng...)']
    ],
    traps: [
      'Không dùng "more" với tính từ đã thêm -er (more faster ✗ → faster ✓).',
      'Sau so sánh nhất thường có "the" và phạm vi (in/of).',
      '"Fewer" đi với danh từ đếm được; "less" đi với danh từ không đếm được.'
    ],
    quiz: [
      { q: 'The new system is ___ more reliable than the old one.', opts: ['very', 'much', 'too', 'so'], a: 1, e: 'Trạng từ nhấn mạnh so sánh hơn: much more reliable.' },
      { q: 'This is one of the ___ successful campaigns we have ever run.', opts: ['more', 'most', 'much', 'better'], a: 1, e: 'one of the + so sánh nhất + N số nhiều → most successful.' },
      { q: 'We need ___ staff and less overtime to reduce costs.', opts: ['fewer', 'less', 'little', 'many'], a: 0, e: 'Staff là danh từ đếm được số nhiều → fewer.' }
    ]
  },
  {
    id: 11, title: 'Danh từ đếm được, không đếm được & lượng từ', tag: 'noun',
    goal: 'Chọn đúng lượng từ và dạng danh từ số ít/số nhiều.',
    explain: [
      'Đếm được: có số nhiều (-s/-es), dùng a/an, many, few, a few, several, a number of.',
      'Không đếm được: không có -s, không dùng a/an, dùng much, little, a little, a great deal of, an amount of.',
      'Dùng cho cả hai: some, any, a lot of, lots of, plenty of, most, all, no.',
      'Danh từ không đếm được hay gặp trong TOEIC: information, equipment, furniture, advice, luggage, baggage, news, research, evidence, progress, money, staff (tập thể), machinery, software.',
      '"Each/Every + N số ít"; "All/Most + N số nhiều hoặc không đếm được".'
    ],
    examples: [
      ['The office manager ordered new ___ for the meeting room.', 'Quản lý văn phòng đã đặt đồ nội thất mới cho phòng họp. (furniture – không đếm được)'],
      ['There are ___ chairs available in the conference room.', 'Có vài chiếc ghế trống trong phòng hội nghị. (a few – đếm được)'],
      ['We have received a great deal of ___ about the new product.', 'Chúng tôi đã nhận được rất nhiều thông tin về sản phẩm mới. (information – không đếm được)']
    ],
    traps: [
      'Không có "informations", "equipments", "furnitures", "advices" trong tiếng Anh chuẩn.',
      '"Staff" thường đi với động từ số nhiều khi chỉ tập thể nhân viên, nhưng không thêm -s.',
      '"A little" (một chút, tích cực) khác "little" (hầu như không, tiêu cực); tương tự "a few" vs "few".'
    ],
    quiz: [
      { q: 'The technician gave us some useful ___ about the new machine.', opts: ['advice', 'advices', 'advise', 'advising'], a: 0, e: 'Advice là danh từ không đếm được → advice.' },
      { q: 'There is not ___ time left to finish the report.', opts: ['many', 'much', 'few', 'a few'], a: 1, e: 'Time không đếm được → much.' },
      { q: '___ of the equipment in the lab was damaged in the flood.', opts: ['Many', 'Most', 'Few', 'Several'], a: 1, e: '"Most of + danh từ không đếm được" → Most; động từ was số ít.' }
    ]
  },
  {
    id: 12, title: 'Mạo từ a / an / the', tag: 'article',
    goal: 'Dùng mạo từ đúng với danh từ đếm được số ít và các trường hợp xác định.',
    explain: [
      'a/an + danh từ đếm được số ít (a trước phụ âm, an trước nguyên âm: an hour, an MBA, a university).',
      'the: danh từ đã được xác định (đã nhắc tới, có cụm bổ nghĩa rõ ràng, duy nhất: the sun, the manager of our team).',
      'Không dùng mạo từ: danh từ số nhiều/không đếm được nói chung (Employees should...; Information is...), trước tên riêng công ty/thành phố, và trong nhiều cụm cố định (go to work, by bus, at home).',
      'The + tính từ = tập thể: the young, the rich. The + so sánh nhất.'
    ],
    examples: [
      ['She is ___ accountant at a multinational company.', 'Cô ấy là kế toán tại một công ty đa quốc gia. (an – trước nguyên âm)'],
      ['___ manager asked us to submit the report by Friday.', 'Người quản lý yêu cầu chúng tôi nộp báo cáo trước thứ Sáu. (The – người quản lý cụ thể)'],
      ['We need ___ information about the new policy.', 'Chúng tôi cần thông tin về chính sách mới. (không mạo từ – information không đếm được nói chung)']
    ],
    traps: [
      'Chỗ trống trước danh từ số ít đếm được luôn cần a/an/the hoặc từ hạn định (my, this, some...).',
      '"an hour", "an honest man" (h câm); "a university", "a European country" (phát âm /juː/).',
      'Không dùng "the" trước tên bữa ăn, ngôn ngữ, môn thể thao, phần lớn tên quốc gia.'
    ],
    quiz: [
      { q: 'The company is looking for ___ experienced sales manager.', opts: ['a', 'an', 'the', 'no article'], a: 1, e: '"experienced" bắt đầu bằng nguyên âm → an.' },
      { q: 'All employees must attend ___ meeting at 9 a.m. tomorrow.', opts: ['a', 'an', 'the', 'no article'], a: 2, e: 'Cuộc họp đã xác định (at 9 a.m. tomorrow) → the.' },
      { q: '___ information you requested has been sent by email.', opts: ['A', 'An', 'The', 'No article'], a: 2, e: 'Thông tin đã được xác định bởi mệnh đề quan hệ → The.' }
    ]
  },
  {
    id: 13, title: 'Đại từ (Pronouns)', tag: 'pronoun',
    goal: 'Chọn đại từ nhân xưng, sở hữu, phản thân và "one/ones" đúng ngữ cảnh.',
    explain: [
      'Chủ ngữ: I, you, he, she, it, we, they. Tân ngữ: me, you, him, her, it, us, them.',
      'Sở hữu: my/your/his/her/its/our/their + N; mine/yours/his/hers/ours/theirs đứng một mình.',
      'Phản thân: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves – dùng khi chủ ngữ và tân ngữ là cùng người.',
      '"one/ones" thay cho danh từ đếm được đã nhắc tới để tránh lặp; "that/those" thay cho danh từ xác định (thường trong so sánh).',
      '"each other" (lẫn nhau, 2+ người) khác "themselves" (tự mình).'
    ],
    examples: [
      ['The new printer is faster than ___ we used before.', 'Máy in mới nhanh hơn chiếc chúng tôi từng dùng. (the one – thay cho printer)'],
      ['Ms. Tran prepared the presentation ___ without any help.', 'Cô Trần tự chuẩn bị bài thuyết trình mà không cần giúp đỡ. (herself – phản thân)'],
      ['The two departments agreed to help ___ with the merger.', 'Hai phòng ban đồng ý giúp đỡ lẫn nhau trong thương vụ sáp nhập. (each other)']
    ],
    traps: [
      'Sau giới từ dùng tân ngữ (between you and me, not "between you and I").',
      '"Its" (sở hữu) khác "it\'s" (= it is).',
      'Đại từ phải hợp với danh từ được thay thế về số ít/số nhiều.'
    ],
    quiz: [
      { q: 'The design of the new phone is similar to ___ of the previous model.', opts: ['it', 'that', 'one', 'those'], a: 1, e: 'Thay cho "the design" (số ít, xác định) → that.' },
      { q: 'The team members encouraged ___ to finish the project on time.', opts: ['each other', 'themselves', 'them', 'their'], a: 0, e: 'Các thành viên động viên lẫn nhau → each other.' },
      { q: 'Please send the invoice to ___ as soon as possible.', opts: ['I', 'me', 'my', 'mine'], a: 1, e: 'Sau giới từ "to" cần tân ngữ → me.' }
    ]
  },
  {
    id: 14, title: 'Danh động từ & động từ nguyên mẫu (Gerunds & Infinitives)', tag: 'gerund',
    goal: 'Nhớ các động từ đi với V-ing hoặc to-V, và cấu trúc sau giới từ.',
    explain: [
      'Sau giới từ (in, on, of, for, about, without, by, instead of, look forward to, be used to) → V-ing.',
      'Động từ thường đi với V-ing: enjoy, avoid, finish, consider, suggest, recommend, mind, keep, practice, postpone, deny, involve, risk.',
      'Động từ thường đi với to-V: decide, expect, hope, plan, promise, refuse, agree, offer, manage, fail, afford, seem, tend.',
      'Một số động từ đi cả hai với nghĩa khác: remember/forget to-V (việc cần làm) vs V-ing (đã làm); stop to-V (dừng lại để làm) vs stop V-ing (ngừng làm); try to-V (cố gắng) vs try V-ing (thử).',
      'Chủ ngữ là hành động → V-ing: Smoking is not allowed here.'
    ],
    examples: [
      ['We look forward to ___ from you soon.', 'Chúng tôi mong sớm nhận được phản hồi từ bạn. (hearing – sau giới từ "to")'],
      ['The company decided ___ a new branch in Da Nang.', 'Công ty quyết định mở chi nhánh mới ở Đà Nẵng. (to open – decide + to-V)'],
      ['Please avoid ___ personal calls during working hours.', 'Vui lòng tránh gọi điện cá nhân trong giờ làm việc. (making – avoid + V-ing)']
    ],
    traps: [
      '"Look forward to" – "to" ở đây là giới từ, nên theo sau là V-ing, không phải to-V.',
      'Sau "would you mind" dùng V-ing: Would you mind opening the window?',
      'Sau "make/let/have" (causative chủ động) dùng V nguyên mẫu không "to": The manager made us work late.'
    ],
    quiz: [
      { q: 'The manager suggested ___ the meeting until next week.', opts: ['postpone', 'to postpone', 'postponing', 'postponed'], a: 2, e: 'Suggest + V-ing → postponing.' },
      { q: 'All staff are required ___ their ID cards at the gate.', opts: ['show', 'to show', 'showing', 'showed'], a: 1, e: 'Be required + to-V → to show.' },
      { q: 'She is used to ___ under pressure.', opts: ['work', 'working', 'to work', 'worked'], a: 1, e: 'Be used to + V-ing → working.' }
    ]
  },
  {
    id: 15, title: 'Phân từ & mệnh đề rút gọn (Participles)', tag: 'participle',
    goal: 'Phân biệt V-ing (chủ động) và V3 (bị động) khi rút gọn mệnh đề.',
    explain: [
      'Rút gọn mệnh đề chủ động → V-ing: The man who is talking to the client → The man talking to the client.',
      'Rút gọn mệnh đề bị động → V3: The report which was written by Ms. Lee → The report written by Ms. Lee.',
      'Tính từ phân từ: V-ing mô tả bản chất sự vật (interesting, exciting, confusing); V3 mô tả cảm xúc con người (interested, excited, confused).',
      'Cụm phân từ đầu câu: Founded in 1990, the company... (bị động); Knowing the deadline, she... (chủ động).',
      'Sau danh từ, nếu danh từ TỰ LÀM hành động → V-ing; nếu được làm → V3.'
    ],
    examples: [
      ['The products ___ in this factory are exported to Europe.', 'Các sản phẩm được sản xuất tại nhà máy này được xuất khẩu sang châu Âu. (manufactured – bị động)'],
      ['Customers ___ about the delay will receive a refund.', 'Khách hàng phàn nàn về sự chậm trễ sẽ được hoàn tiền. (complaining – chủ động)'],
      ['The audience was ___ by the speaker\'s presentation.', 'Khán giả bị cuốn hút bởi bài thuyết trình của diễn giả. (impressed – cảm xúc bị động)']
    ],
    traps: [
      'Hỏi: danh từ trước chỗ trống tự làm hành động hay được làm? Tự làm → V-ing; được làm → V3.',
      'Đừng nhầm "interesting" và "interested"; "boring" và "bored".',
      'Không chọn V-ing/V3 nếu câu cần động từ chính (chia thì).'
    ],
    quiz: [
      { q: 'The package ___ to the wrong address will be resent.', opts: ['delivering', 'delivered', 'deliver', 'to deliver'], a: 1, e: 'Kiện hàng được giao (bị động) → delivered.' },
      { q: 'The employees ___ in the survey will remain anonymous.', opts: ['participating', 'participated', 'participate', 'to participate'], a: 0, e: 'Nhân viên tham gia (chủ động) → participating.' },
      { q: 'We were ___ to hear about the company\'s record profits.', opts: ['exciting', 'excited', 'excite', 'excitement'], a: 1, e: 'Cảm xúc của người (we) → excited.' }
    ]
  },
  {
    id: 16, title: 'Động từ khuyết thiếu & lời đề nghị lịch sự (Modals)', tag: 'modal',
    goal: 'Dùng đúng modal + V, phân biệt must/have to, should, may/might, could và cấu trúc đề nghị.',
    explain: [
      'Modal + V nguyên mẫu (không "to", không thêm -s): can, could, may, might, must, should, would, will, shall.',
      'Khả năng: may/might/could + V. Nghĩa vụ: must (người nói thấy cần) / have to (quy định bên ngoài). Khuyên bảo: should/ought to.',
      'Suy đoán: must be (chắc chắn là), can\'t be (không thể là), may/might be (có thể là).',
      'Bị động: modal + be + V3; hoàn thành: modal + have + V3 (should have done = lẽ ra nên làm).',
      'Lời đề nghị lịch sự: Could/Would you please + V...? Would you mind + V-ing...? May I...?'
    ],
    examples: [
      ['Passengers ___ fasten their seat belts during takeoff.', 'Hành khách phải thắt dây an toàn khi cất cánh. (must – quy định)'],
      ['The meeting ___ be postponed because the manager is ill.', 'Cuộc họp có thể bị hoãn vì giám đốc bị ốm. (may/might – khả năng)'],
      ['You ___ have submitted the report yesterday; the deadline was 5 p.m.', 'Lẽ ra bạn nên nộp báo cáo hôm qua; hạn chót là 5 giờ chiều. (should – should have + V3)']
    ],
    traps: [
      'Sau modal không thêm -s, không dùng "to": He must to go ✗ → He must go ✓.',
      '"Mustn\'t" = không được phép; "don\'t have to" = không cần thiết.',
      'Trong câu bị động: The form must be signed (không phải "must signed").'
    ],
    quiz: [
      { q: 'All visitors ___ wear a safety helmet on the construction site.', opts: ['must', 'must to', 'musts', 'are must'], a: 0, e: 'Must + V nguyên mẫu → must wear.' },
      { q: 'The documents ___ be signed by the director before Friday.', opts: ['must', 'must to', 'are must', 'musts'], a: 0, e: 'Modal + be + V3 → must be signed.' },
      { q: '___ you mind waiting a few minutes while I check the schedule?', opts: ['Would', 'Should', 'Must', 'Do'], a: 0, e: 'Would you mind + V-ing: lời đề nghị lịch sự.' }
    ]
  },
  {
    id: 17, title: 'Thể sai khiến (Causatives)', tag: 'causative',
    goal: 'Dùng have/get something done và have/make/let somebody do something.',
    explain: [
      'Nhờ người khác làm gì: have/get + tân ngữ (vật) + V3. Ví dụ: I had my car repaired yesterday.',
      'have/get + người + V nguyên mẫu: I had the technician fix my computer. (get ít trang trọng hơn, thường + to-V với người: get someone to do something)',
      'make + người + V: The manager made us stay late. (bắt buộc)',
      'let + người + V: My boss let me leave early. (cho phép)',
      'Bị động với make: be made to do something: We were made to wait for two hours.'
    ],
    examples: [
      ['The company had its website ___ last month.', 'Công ty đã cho thiết kế lại trang web tháng trước. (redesigned – have sth done)'],
      ['The supervisor made all workers ___ safety goggles.', 'Người giám sát bắt tất cả công nhân đeo kính bảo hộ. (wear – make sb do sth)'],
      ['I will get the IT department ___ the problem tomorrow.', 'Tôi sẽ nhờ phòng IT sửa lỗi này vào ngày mai. (to fix – get sb to do sth)']
    ],
    traps: [
      'Phân biệt: have someone do something (chủ động) vs have something done (bị động/nhờ vụ).',
      'Sau "make/let" không có "to" ở chủ động, nhưng bị động "be made to V".',
      '"Need + V-ing" mang nghĩa bị động: The report needs finishing = needs to be finished.'
    ],
    quiz: [
      { q: 'We need to have the air conditioner ___ before summer.', opts: ['service', 'serviced', 'servicing', 'to service'], a: 1, e: 'Have something done → serviced.' },
      { q: 'The new regulations made all employees ___ training.', opts: ['attend', 'to attend', 'attending', 'attended'], a: 0, e: 'Make sb do sth → attend.' },
      { q: 'She got her assistant ___ the flight for her.', opts: ['book', 'to book', 'booked', 'booking'], a: 1, e: 'Get sb to do sth → to book.' }
    ]
  },
  {
    id: 18, title: 'Câu tường thuật (Reported speech)', tag: 'reported',
    goal: 'Lùi thì và đổi đại từ, trạng từ khi tường thuật lời nói.',
    explain: [
      'Khi động từ tường thuật ở quá khứ (said, told, announced, reported), thì thường lùi một bậc: hiện tại đơn → quá khứ đơn; quá khứ đơn/hiện tại hoàn thành → quá khứ hoàn thành; will → would; can → could; must → had to.',
      'Đại từ và trạng từ chỉ nơi chốn/thời gian đổi theo ngữ cảnh: I → he/she; here → there; today → that day; tomorrow → the next day; yesterday → the day before.',
      'Câu hỏi Yes/No: asked + if/whether + S + V (trật tự câu trần thuật).',
      'Câu hỏi có từ để hỏi: asked + wh-word + S + V. Mệnh lệnh/đề nghị: told/asked + O + (not) to V.'
    ],
    examples: [
      ['The manager said that the meeting ___ at 10 a.m. the next day.', 'Giám đốc nói rằng cuộc họp sẽ diễn ra lúc 10 giờ sáng hôm sau. (would start)'],
      ['The customer asked ___ the warranty covered the repair.', 'Khách hàng hỏi liệu bảo hành có chi trả cho việc sửa chữa không. (if/whether)'],
      ['The supervisor told us ___ late for the shift.', 'Người giám sát bảo chúng tôi đừng đến muộn ca làm. (not to be)']
    ],
    traps: [
      'Trong câu hỏi gián tiếp KHÔNG đảo trợ động từ: He asked where I lived (không phải where did I live).',
      '"Said" không có tân ngữ người; "told" phải có tân ngữ người: told me, told us.',
      'Nếu câu nói vẫn đúng ở hiện tại (sự thật), có thể không lùi thì.'
    ],
    quiz: [
      { q: 'The receptionist asked me ___ I had made a reservation.', opts: ['that', 'if', 'what', 'which'], a: 1, e: 'Câu hỏi Yes/No gián tiếp → if/whether.' },
      { q: 'Ms. Lee said she ___ the report the day before.', opts: ['finishes', 'has finished', 'had finished', 'will finish'], a: 2, e: 'Lùi thì quá khứ hoàn thành → had finished.' },
      { q: 'The doctor advised him ___ more exercise.', opts: ['take', 'to take', 'taking', 'took'], a: 1, e: 'Advise sb to do sth → to take.' }
    ]
  },
  {
    id: 19, title: 'Giả định cách & lời đề nghị trang trọng (Subjunctive)', tag: 'subjunctive',
    goal: 'Nhận diện cấu trúc "require/recommend/suggest/insist that + S + (should) V" và "It is essential that...".',
    explain: [
      'Sau các động từ: suggest, recommend, propose, require, request, demand, insist, order + that + S + (should) + V nguyên mẫu (không chia, không thêm -s).',
      'Dạng bị động: that + S + (should) be + V3.',
      'Sau tính từ: It is important/essential/necessary/vital that + S + (should) + V.',
      'Dạng danh từ: The recommendation/requirement that + S + (should) + V.',
      'Lưu ý: "suggest" còn có cấu trúc suggest + V-ing (không có tân ngữ người): He suggested taking a break.'
    ],
    examples: [
      ['The manager requested that the report ___ by Friday.', 'Giám đốc yêu cầu báo cáo được nộp trước thứ Sáu. (be submitted – bị động giả định)'],
      ['It is essential that every employee ___ the safety guidelines.', 'Điều cần thiết là mọi nhân viên phải tuân theo hướng dẫn an toàn. (follow – không chia -s)'],
      ['The committee recommended that the company ___ its policy.', 'Ủy ban đề nghị công ty sửa đổi chính sách. (revise – nguyên mẫu)']
    ],
    traps: [
      'Đừng chia động từ theo chủ ngữ số ít trong mệnh đề "that": that he arrive (không phải arrives).',
      'Phân biệt "suggest that S (should) V" và "suggest + V-ing".',
      'Cấu trúc hay gặp trong email công việc: We request that all applicants submit...'
    ],
    quiz: [
      { q: 'The HR department requires that all candidates ___ a background check.', opts: ['undergo', 'undergoes', 'undergoing', 'to undergo'], a: 0, e: 'Require that S + (should) V → undergo.' },
      { q: 'It is important that the invoice ___ before the end of the month.', opts: ['pays', 'be paid', 'is paying', 'paid'], a: 1, e: 'Bị động giả định: be + V3 → be paid.' },
      { q: 'The consultant suggested ___ the marketing strategy.', opts: ['change', 'to change', 'changing', 'changed'], a: 2, e: 'Suggest + V-ing → changing.' }
    ]
  },
  {
    id: 20, title: 'Từ dễ nhầm & Word choice', tag: 'word-choice',
    goal: 'Phân biệt các cặp từ hay gây lỗi trong Part 5 và viết email.',
    explain: [
      'make vs do: make a decision/mistake/appointment/progress; do research/business/housework/your best.',
      'say vs tell: say something (to someone); tell someone something; tell a story/the truth/a lie.',
      'borrow vs lend: borrow something FROM someone (mượn); lend something TO someone (cho mượn).',
      'raise vs rise: raise + tân ngữ (tăng cái gì, nâng); rise = tự tăng (không tân ngữ).',
      'lay vs lie: lay + tân ngữ (đặt); lie = nằm (lie–lay–lain); lie = nói dối (lie–lied–lied).',
      'remind vs remember; affect (v) vs effect (n); economic vs economical; beside (bên cạnh) vs besides (ngoài ra).'
    ],
    examples: [
      ['The board will ___ a final decision tomorrow.', 'Hội đồng quản trị sẽ đưa ra quyết định cuối cùng vào ngày mai. (make)'],
      ['Could you ___ me your laptop for an hour?', 'Bạn có thể cho tôi mượn laptop một tiếng không? (lend)'],
      ['The new policy had a positive ___ on employee morale.', 'Chính sách mới có tác động tích cực đến tinh thần nhân viên. (effect – danh từ)']
    ],
    traps: [
      '"Remind someone to do something" (nhắc ai làm gì) vs "remember to do something" (nhớ làm gì).',
      '"Rise" không có tân ngữ: Prices rose. "Raise" cần tân ngữ: The company raised prices.',
      '"Personnel" = nhân sự (không đếm được, động từ số ít/số nhiều tùy ngữ cảnh); "personal" = cá nhân (tính từ).'
    ],
    quiz: [
      { q: 'The company plans to ___ prices by 5 percent next month.', opts: ['rise', 'raise', 'arise', 'arouse'], a: 1, e: 'Cần tân ngữ "prices" → raise.' },
      { q: 'Please ___ me to call the client at 3 p.m.', opts: ['remember', 'remind', 'recall', 'memorize'], a: 1, e: 'Nhắc ai làm gì → remind me to call.' },
      { q: 'The new software had a significant ___ on productivity.', opts: ['affect', 'effect', 'effective', 'effectively'], a: 1, e: 'Sau tính từ cần danh từ → effect.' }
    ]
  },
  {
    id: 21, title: 'Cụm động từ & thành ngữ công sở (Phrasal verbs)', tag: 'phrasal',
    goal: 'Hiểu các phrasal verb thường gặp trong nghe hiểu và đọc hiểu TOEIC.',
    explain: [
      'follow up (with): theo dõi, liên hệ lại. carry out: thực hiện. put off: hoãn lại (= postpone). call off: hủy (= cancel).',
      'look into: điều tra, xem xét. look forward to: mong đợi. take over: tiếp quản. turn down: từ chối / giảm âm lượng. turn in: nộp.',
      'fill in / fill out: điền biểu mẫu. hand in: nộp. set up: thiết lập, sắp xếp. run out of: hết. bring up: nêu ra (vấn đề).',
      'come up with: nghĩ ra. get along with: hòa hợp với. keep up with: theo kịp. put up with: chịu đựng. point out: chỉ ra.'
    ],
    examples: [
      ['The meeting has been ___ until next Monday.', 'Cuộc họp đã bị hoãn đến thứ Hai tới. (put off)'],
      ['We need to ___ the problem as soon as possible.', 'Chúng ta cần điều tra vấn đề càng sớm càng tốt. (look into)'],
      ['Please ___ the form and return it to the front desk.', 'Vui lòng điền vào biểu mẫu và trả lại lễ tân. (fill out / fill in)']
    ],
    traps: [
      'Phrasal verb thường được paraphrase trong câu hỏi TOEIC: put off = postpone = delay; look into = investigate; carry out = conduct.',
      'Tân ngữ là đại từ phải đứng giữa: put it off (không phải put off it).',
      'Phân biệt "turn down" (từ chối) và "turn up" (xuất hiện, tăng âm lượng).'
    ],
    quiz: [
      { q: 'The company decided to ___ the launch because of technical problems.', opts: ['put off', 'put on', 'put up', 'put out'], a: 0, e: 'Hoãn → put off.' },
      { q: 'A team of experts was asked to ___ the cause of the accident.', opts: ['look after', 'look into', 'look for', 'look up'], a: 1, e: 'Điều tra → look into.' },
      { q: 'New employees should ___ with the company dress code.', opts: ['come up', 'keep up', 'comply', 'get along'], a: 2, e: 'Comply with = tuân theo (phù hợp nghĩa và giới từ with).' }
    ]
  },
  {
    id: 22, title: 'Mệnh đề danh ngữ & câu hỏi gián tiếp', tag: 'noun-clause',
    goal: 'Dùng đúng trật tự từ trong mệnh đề danh ngữ (what, how, whether, that).',
    explain: [
      'Mệnh đề danh ngữ có thể làm chủ ngữ, tân ngữ hoặc bổ ngữ: What she said surprised everyone. / I don\'t know when the train leaves.',
      'Trật tự trong mệnh đề danh ngữ luôn là S + V (không đảo trợ động từ): Could you tell me where the nearest bank is?',
      'Sau "that" là mệnh đề trần thuật: The report shows that sales have increased.',
      'Sau giới từ có thể dùng mệnh đề danh ngữ: We talked about how we could reduce costs.',
      '"Whether" (liệu) dùng sau động từ/giới từ; "if" ít dùng sau giới từ hoặc đầu câu chủ ngữ.'
    ],
    examples: [
      ['Could you tell me ___ the next train departs?', 'Bạn có thể cho tôi biết chuyến tàu tiếp theo khởi hành lúc nào không? (when – trật tự S+V)'],
      ['___ the manager said at the meeting was very encouraging.', 'Những gì giám đốc nói tại cuộc họp rất đáng khích lệ. (What – chủ ngữ mệnh đề danh ngữ)'],
      ['The survey indicates ___ most customers prefer online shopping.', 'Khảo sát chỉ ra rằng hầu hết khách hàng thích mua sắm trực tuyến. (that)']
    ],
    traps: [
      'Không đảo trợ động từ sau từ để hỏi trong mệnh đề danh ngữ: where the bank is (không phải where is the bank).',
      'Sau "what" không dùng danh từ đi kèm nếu "what" đã làm tân ngữ: what you need (không phải what things you need).',
      '"That" có thể bị lược bỏ sau nhiều động từ (think, believe, say), nhưng không lược bỏ khi làm chủ ngữ.'
    ],
    quiz: [
      { q: 'The manual explains ___ the new machine should be operated.', opts: ['how', 'what', 'which', 'who'], a: 0, e: 'Giải thích cách vận hành → how.' },
      { q: 'Could you tell me ___ the sales meeting begins?', opts: ['what time does', 'what time', 'when does', 'that time'], a: 1, e: 'Mệnh đề danh ngữ giữ trật tự S+V → what time the sales meeting begins.' },
      { q: '___ the company needs most right now is a clear marketing plan.', opts: ['That', 'What', 'Which', 'Whether'], a: 1, e: 'What = the thing that, làm chủ ngữ → What.' }
    ]
  },
  {
    id: 23, title: 'Chiến lược Part 6 & từ nối trong văn bản', tag: 'strategy',
    goal: 'Làm Part 6 nhanh: đọc câu chứa chỗ trống, xác định loại từ/cụm từ cần điền.',
    explain: [
      'Part 6 gồm 4 đoạn văn (email, thông báo, thư, quảng cáo), mỗi đoạn 4 chỗ trống. 16 câu trong khoảng 8–10 phút.',
      'Với mỗi chỗ trống, đọc cả câu và câu liền trước/sau. Chọn đáp án theo 3 nhóm: ngữ pháp (loại từ, thì, giới từ), từ vựng (collocation), logic (từ nối, đại từ).',
      'Câu hỏi thêm một câu vào đoạn: chọn câu nối phù hợp nhất về ý và đại từ liên kết.',
      'Mẹo: gạch chân từ khóa ở câu trước, dự đoán nghĩa trước khi xem đáp án. Đừng dành quá 60 giây cho một câu.'
    ],
    examples: [
      ['We are pleased to announce that our new branch ___ on Monday.', 'Chúng tôi vui mừng thông báo chi nhánh mới sẽ mở cửa vào thứ Hai. (will open – thì tương lai)'],
      ['The training session is mandatory; ___, please make sure you attend.', 'Buổi đào tạo là bắt buộc; do đó, hãy chắc chắn bạn tham dự. (therefore – logic kết quả)'],
      ['If you have any questions, please contact Ms. Lee ___ extension 204.', 'Nếu có câu hỏi, vui lòng liên hệ cô Lee theo số máy nhánh 204. (at – giới từ với extension)']
    ],
    traps: [
      'Đọc lướt cả đoạn trước để nắm loại văn bản (email, thông báo...) và người nhận.',
      'Chú ý đại từ: "it/they/this/these" phải khớp với danh từ được nhắc trước đó.',
      'Với câu hỏi từ vựng, loại đáp án sai nghĩa hoặc sai collocation trước.'
    ],
    quiz: [
      { q: 'The seminar is free, but ___ is required.', opts: ['register', 'registration', 'registered', 'to register'], a: 1, e: 'Sau "but" cần chủ ngữ danh từ → registration.' },
      { q: 'The shipment was delayed; ___, we apologize for the inconvenience.', opts: ['however', 'therefore', 'although', 'because'], a: 1, e: 'Kết quả/xin lỗi → therefore.' },
      { q: 'Please contact the HR office if you have ___ questions about the policy.', opts: ['some', 'any', 'much', 'a little'], a: 1, e: 'Câu điều kiện dùng "any" với danh từ số nhiều → any questions.' }
    ]
  },
  {
    id: 24, title: 'Chiến lược Part 7 & paraphrase', tag: 'strategy',
    goal: 'Đọc hiểu nhanh bằng cách xác định loại câu hỏi và tìm từ khóa tương ứng.',
    explain: [
      'Part 7: đọc 1 đoạn đơn, 2 đoạn đôi và 3 đoạn ba. Không đọc kỹ toàn bộ ngay từ đầu – đọc câu hỏi trước để biết cần tìm gì.',
      'Các loại câu hỏi: main idea (ý chính), detail (chi tiết), inference (suy luận), vocabulary (nghĩa từ trong ngữ cảnh), purpose (mục đích), NOT/EXCEPT.',
      'Paraphrase là chìa khóa: đáp án đúng thường dùng từ đồng nghĩa với bài đọc (purchase = buy; require = need; assist = help; approximately = about).',
      'Đoạn đôi/ba: câu hỏi đầu thường hỏi mục đích chung hoặc quan hệ giữa các tài liệu; câu sau hỏi chi tiết trong từng tài liệu.',
      'Quản lý thời gian: khoảng 1 phút/câu cho Part 7; câu khó đánh dấu và quay lại.'
    ],
    examples: [
      ['The notice is most likely to ___ .', 'Thông báo có khả năng nhằm mục đích gì? (câu hỏi purpose – tìm mục đích chung)'],
      ['The word "complimentary" in line 5 is closest in meaning to ___.', 'Từ "complimentary" gần nghĩa nhất với từ nào? (miễn phí = free)'],
      ['What is suggested about the new policy?', 'Có thể suy ra điều gì về chính sách mới? (câu hỏi inference – thông tin không nói trực tiếp)']
    ],
    traps: [
      'Đáp án có từ giống y hệt bài đọc thường là bẫy; đáp án đúng thường được paraphrase.',
      'Câu hỏi NOT/EXCEPT: đọc kỹ và loại từng phương án đã được nhắc trong bài.',
      'Với câu hỏi số liệu, chú ý đơn vị và thời điểm (năm nào, tháng nào).'
    ],
    quiz: [
      { q: 'In the sentence "Applicants must submit their forms by Friday", the word "submit" is closest in meaning to ___.', opts: ['hand in', 'look for', 'take out', 'put off'], a: 0, e: 'Submit = hand in = nộp.' },
      { q: 'A question that asks "What is the purpose of the email?" is a question about ___.', opts: ['a specific detail', 'the main purpose', 'a vocabulary word', 'a number'], a: 1, e: 'Purpose question hỏi mục đích chính của văn bản.' },
      { q: 'If a passage says "The store will be closed temporarily", the word "temporarily" means ___.', opts: ['permanently', 'for a short time', 'at night', 'without notice'], a: 1, e: 'Temporarily = tạm thời, trong thời gian ngắn.' }
    ]
  }
];
