/* TOEIC 90 – Ngân hàng đọc hiểu: 80 câu Part 5, 6 đoạn Part 6, 10 đoạn Part 7 */
window.TD = window.TD || {};

TD.part5 = [
  { id: 'g1', tag: 'word-form', q: 'The company is looking for a highly ___ engineer to lead the new project.', opts: ['experience', 'experienced', 'experiencing', 'experientially'], a: 1, e: 'Sau trạng từ "highly" và trước danh từ "engineer" cần tính từ → experienced.' },
  { id: 'g2', tag: 'word-form', q: 'Please read the safety instructions ___ before operating the machine.', opts: ['care', 'careful', 'carefully', 'carefulness'], a: 2, e: 'Bổ nghĩa cho động từ "read" → trạng từ carefully.' },
  { id: 'g3', tag: 'word-form', q: 'The ___ of the new branch will take place next month.', opts: ['open', 'opening', 'openly', 'opened'], a: 1, e: 'Sau mạo từ "The" cần danh từ → opening.' },
  { id: 'g4', tag: 'word-form', q: 'All employees must complete the online training by the end of the week; ___ is required.', opts: ['participate', 'participant', 'participation', 'participating'], a: 2, e: 'Cần danh từ làm chủ ngữ → participation.' },
  { id: 'g5', tag: 'word-form', q: 'The new software is more ___ than the previous version.', opts: ['rely', 'reliable', 'reliably', 'reliance'], a: 1, e: 'Sau "more" cần tính từ → reliable.' },
  { id: 'g6', tag: 'word-form', q: 'The manager praised the team for completing the project so ___.', opts: ['efficient', 'efficiency', 'efficiently', 'efficiencies'], a: 2, e: 'Bổ nghĩa cho động từ "completing" → efficiently.' },
  { id: 'g7', tag: 'word-form', q: 'The report shows a ___ increase in online sales this year.', opts: ['signify', 'significant', 'significantly', 'significance'], a: 1, e: 'Trước danh từ "increase" cần tính từ → significant.' },
  { id: 'g8', tag: 'word-form', q: 'Applicants must have at least three years of ___ in a similar position.', opts: ['expert', 'experience', 'experienced', 'experiential'], a: 1, e: 'Sau giới từ "of" cần danh từ → experience.' },
  { id: 'g9', tag: 'tense', q: 'The finance team ___ the quarterly report right now.', opts: ['prepares', 'prepare', 'is preparing', 'has prepared'], a: 2, e: '"right now" → hiện tại tiếp diễn, chủ ngữ số ít → is preparing.' },
  { id: 'g10', tag: 'tense', q: 'Ms. Park ___ the marketing department since 2020.', opts: ['leads', 'led', 'has led', 'is leading'], a: 2, e: '"since 2020" → hiện tại hoàn thành → has led.' },
  { id: 'g11', tag: 'tense', q: 'The shipment ___ at the warehouse two days ago.', opts: ['arrives', 'has arrived', 'arrived', 'was arriving'], a: 2, e: '"two days ago" → quá khứ đơn → arrived.' },
  { id: 'g12', tag: 'tense', q: 'The shuttle bus ___ the airport every thirty minutes.', opts: ['leaves', 'is leaving', 'has left', 'will leave'], a: 0, e: 'Lịch trình cố định → hiện tại đơn → leaves.' },
  { id: 'g13', tag: 'tense', q: 'We ___ with the supplier in Tokyo next Thursday.', opts: ['meet', 'are meeting', 'met', 'have met'], a: 1, e: 'Kế hoạch đã sắp xếp → hiện tại tiếp diễn → are meeting.' },
  { id: 'g14', tag: 'tense', q: 'The new policy ___ yet, so please wait for the official announcement.', opts: ['has not announced', 'has not been announced', 'did not announce', 'was not announcing'], a: 1, e: 'Bị động + "yet" → has not been announced.' },
  { id: 'g15', tag: 'passive', q: 'The annual report ___ by the finance team every March.', opts: ['prepares', 'is prepared', 'has prepared', 'preparing'], a: 1, e: 'Báo cáo được lập (bị động), thói quen → is prepared.' },
  { id: 'g16', tag: 'passive', q: 'All applications must ___ before Friday.', opts: ['submit', 'be submitted', 'submitting', 'have submitted'], a: 1, e: 'Modal + be + V3 → must be submitted.' },
  { id: 'g17', tag: 'passive', q: 'The road ___ because of heavy snow last night.', opts: ['closed', 'was closed', 'is closed', 'has closed'], a: 1, e: 'Bị động, quá khứ đơn → was closed.' },
  { id: 'g18', tag: 'passive', q: 'The new safety rules ___ at tomorrow\'s meeting.', opts: ['will discuss', 'will be discussed', 'are discussing', 'have discussed'], a: 1, e: 'Tương lai bị động → will be discussed.' },
  { id: 'g19', tag: 'agreement', q: 'The information in these files ___ confidential.', opts: ['is', 'are', 'have', 'were'], a: 0, e: 'Chủ ngữ chính "information" không đếm được → is.' },
  { id: 'g20', tag: 'agreement', q: 'A number of customers ___ about the slow delivery.', opts: ['has complained', 'have complained', 'is complaining', 'complains'], a: 1, e: '"A number of + N số nhiều" → động từ số nhiều → have complained.' },
  { id: 'g21', tag: 'agreement', q: 'Each of the participants ___ a name badge at the entrance.', opts: ['receive', 'receives', 'are receiving', 'have received'], a: 1, e: '"Each of..." → động từ số ít → receives.' },
  { id: 'g22', tag: 'agreement', q: 'The manager, together with his assistants, ___ the proposal.', opts: ['have approved', 'has approved', 'are approving', 'approve'], a: 1, e: 'Động từ chia theo "the manager" → has approved.' },
  { id: 'g23', tag: 'agreement', q: 'The number of online orders ___ sharply during the holiday season.', opts: ['increase', 'increases', 'are increasing', 'have increased'], a: 1, e: '"The number of..." → số ít → increases.' },
  { id: 'g24', tag: 'relative', q: 'The technician ___ repaired our printer was very helpful.', opts: ['which', 'who', 'whose', 'where'], a: 1, e: 'Thay cho người làm chủ ngữ → who.' },
  { id: 'g25', tag: 'relative', q: 'The hotel ___ we stayed last summer has been renovated.', opts: ['which', 'that', 'where', 'who'], a: 2, e: 'Thay cho nơi chốn → where.' },
  { id: 'g26', tag: 'relative', q: 'The company ___ headquarters are in Seoul is expanding into Europe.', opts: ['which', 'whose', 'who', 'where'], a: 1, e: 'Sở hữu + danh từ "headquarters" → whose.' },
  { id: 'g27', tag: 'relative', q: 'All the documents ___ by the legal team must be reviewed.', opts: ['preparing', 'prepared', 'prepare', 'to prepare'], a: 1, e: 'Rút gọn bị động → prepared.' },
  { id: 'g28', tag: 'preposition', q: 'The conference will take place ___ March 15.', opts: ['in', 'on', 'at', 'to'], a: 1, e: 'Ngày cụ thể → on.' },
  { id: 'g29', tag: 'preposition', q: 'The new manager is in charge ___ the entire sales team.', opts: ['for', 'of', 'with', 'to'], a: 1, e: 'Cụm cố định: in charge of.' },
  { id: 'g30', tag: 'preposition', q: 'Please submit the expense report ___ the end of the month.', opts: ['by', 'until', 'during', 'while'], a: 0, e: 'By + thời hạn = trước/chậm nhất là.' },
  { id: 'g31', tag: 'preposition', q: 'Ms. Kim is responsible ___ training new staff.', opts: ['of', 'for', 'to', 'with'], a: 1, e: 'Responsible for.' },
  { id: 'g32', tag: 'preposition', q: 'The seminar was canceled ___ the speaker\'s sudden illness.', opts: ['because', 'due to', 'although', 'so'], a: 1, e: 'Due to + cụm danh từ.' },
  { id: 'g33', tag: 'conjunction', q: '___ the bad weather, all flights departed on time.', opts: ['Although', 'Despite', 'Because', 'However'], a: 1, e: 'Sau chỗ trống là cụm danh từ → Despite.' },
  { id: 'g34', tag: 'conjunction', q: 'The meeting was postponed ___ the director was out of the country.', opts: ['because of', 'due to', 'because', 'despite'], a: 2, e: 'Sau chỗ trống là mệnh đề S+V → because.' },
  { id: 'g35', tag: 'conjunction', q: 'The new employee is hardworking; ___, she is always willing to help her colleagues.', opts: ['however', 'moreover', 'although', 'despite'], a: 1, e: 'Bổ sung ý tích cực → moreover.' },
  { id: 'g36', tag: 'conjunction', q: 'Please turn off the lights ___ you leave the office.', opts: ['before', 'during', 'despite', 'because of'], a: 0, e: 'Before + mệnh đề = trước khi.' },
  { id: 'g37', tag: 'conditional', q: 'If the package ___ before noon, it will be shipped today.', opts: ['arrives', 'will arrive', 'arrived', 'would arrive'], a: 0, e: 'Điều kiện loại 1 → arrives.' },
  { id: 'g38', tag: 'conditional', q: 'If I had more time, I ___ the training course.', opts: ['will attend', 'would attend', 'attend', 'have attended'], a: 1, e: 'Điều kiện loại 2 → would attend.' },
  { id: 'g39', tag: 'conditional', q: '___ you require further information, please contact our customer service.', opts: ['Would', 'Should', 'Were', 'Had'], a: 1, e: 'Đảo ngữ trang trọng: Should you require...' },
  { id: 'g40', tag: 'conditional', q: 'The manager would have attended the meeting if she ___ out of town.', opts: ['was not', 'had not been', 'is not', 'would not be'], a: 1, e: 'Điều kiện loại 3: If + had + V3 → had not been.' },
  { id: 'g41', tag: 'comparison', q: 'The new system is ___ more reliable than the old one.', opts: ['very', 'much', 'too', 'so'], a: 1, e: 'Much + so sánh hơn.' },
  { id: 'g42', tag: 'comparison', q: 'This is one of the ___ successful campaigns we have ever run.', opts: ['more', 'most', 'much', 'better'], a: 1, e: 'One of the + so sánh nhất → most successful.' },
  { id: 'g43', tag: 'comparison', q: 'We need ___ staff and less overtime to reduce costs.', opts: ['fewer', 'less', 'little', 'many'], a: 0, e: 'Staff đếm được → fewer.' },
  { id: 'g44', tag: 'comparison', q: 'The ___ you practice, the more confident you will become.', opts: ['more', 'most', 'much', 'many'], a: 0, e: 'The + so sánh hơn..., the + so sánh hơn... → more.' },
  { id: 'g45', tag: 'noun', q: 'The technician gave us some useful ___ about the new machine.', opts: ['advice', 'advices', 'advise', 'advising'], a: 0, e: 'Advice không đếm được → advice.' },
  { id: 'g46', tag: 'noun', q: 'There is not ___ time left to finish the report.', opts: ['many', 'much', 'few', 'a few'], a: 1, e: 'Time không đếm được → much.' },
  { id: 'g47', tag: 'noun', q: 'The office manager ordered new ___ for the meeting room.', opts: ['furniture', 'furnitures', 'a furniture', 'furnishing'], a: 0, e: 'Furniture không đếm được → furniture.' },
  { id: 'g48', tag: 'noun', q: '___ of the equipment in the lab was damaged in the flood.', opts: ['Many', 'Most', 'Few', 'Several'], a: 1, e: 'Most + of + danh từ không đếm được → Most.' },
  { id: 'g49', tag: 'article', q: 'The company is looking for ___ experienced sales manager.', opts: ['a', 'an', 'the', 'no article'], a: 1, e: '"experienced" bắt đầu bằng nguyên âm → an.' },
  { id: 'g50', tag: 'article', q: 'All employees must attend ___ meeting at 9 a.m. tomorrow.', opts: ['a', 'an', 'the', 'no article'], a: 2, e: 'Cuộc họp đã xác định → the.' },
  { id: 'g51', tag: 'article', q: '___ information you requested has been sent by email.', opts: ['A', 'An', 'The', 'No article'], a: 2, e: 'Thông tin đã được xác định → The.' },
  { id: 'g52', tag: 'article', q: 'Mr. Sato works as ___ consultant for a travel company.', opts: ['a', 'an', 'the', 'no article'], a: 0, e: 'Danh từ đếm được số ít, phụ âm → a.' },
  { id: 'g53', tag: 'pronoun', q: 'The design of the new phone is similar to ___ of the previous model.', opts: ['it', 'that', 'one', 'those'], a: 1, e: 'Thay cho "the design" số ít xác định → that.' },
  { id: 'g54', tag: 'pronoun', q: 'The team members encouraged ___ to finish the project on time.', opts: ['each other', 'themselves', 'them', 'their'], a: 0, e: 'Động viên lẫn nhau → each other.' },
  { id: 'g55', tag: 'pronoun', q: 'Please send the invoice to ___ as soon as possible.', opts: ['I', 'me', 'my', 'mine'], a: 1, e: 'Sau giới từ "to" cần tân ngữ → me.' },
  { id: 'g56', tag: 'gerund', q: 'The manager suggested ___ the meeting until next week.', opts: ['postpone', 'to postpone', 'postponing', 'postponed'], a: 2, e: 'Suggest + V-ing → postponing.' },
  { id: 'g57', tag: 'gerund', q: 'All staff are required ___ their ID cards at the gate.', opts: ['show', 'to show', 'showing', 'showed'], a: 1, e: 'Be required + to-V → to show.' },
  { id: 'g58', tag: 'gerund', q: 'She is used to ___ under pressure.', opts: ['work', 'working', 'to work', 'worked'], a: 1, e: 'Be used to + V-ing → working.' },
  { id: 'g59', tag: 'gerund', q: 'We look forward to ___ from you soon.', opts: ['hear', 'hearing', 'heard', 'to hear'], a: 1, e: 'Look forward to + V-ing → hearing.' },
  { id: 'g60', tag: 'gerund', q: 'Please avoid ___ personal calls during working hours.', opts: ['make', 'to make', 'making', 'made'], a: 2, e: 'Avoid + V-ing → making.' },
  { id: 'g61', tag: 'participle', q: 'The package ___ to the wrong address will be resent.', opts: ['delivering', 'delivered', 'deliver', 'to deliver'], a: 1, e: 'Bị động → delivered.' },
  { id: 'g62', tag: 'participle', q: 'The employees ___ in the survey will remain anonymous.', opts: ['participating', 'participated', 'participate', 'to participate'], a: 0, e: 'Chủ động → participating.' },
  { id: 'g63', tag: 'participle', q: 'We were ___ to hear about the company\'s record profits.', opts: ['exciting', 'excited', 'excite', 'excitement'], a: 1, e: 'Cảm xúc của người → excited.' },
  { id: 'g64', tag: 'participle', q: 'The products ___ in this factory are exported to Europe.', opts: ['manufacturing', 'manufactured', 'manufacture', 'to manufacture'], a: 1, e: 'Sản phẩm được sản xuất → manufactured.' },
  { id: 'g65', tag: 'modal', q: 'All visitors ___ wear a safety helmet on the construction site.', opts: ['must', 'must to', 'musts', 'are must'], a: 0, e: 'Must + V nguyên mẫu → must wear.' },
  { id: 'g66', tag: 'modal', q: 'The documents ___ be signed by the director before Friday.', opts: ['must', 'must to', 'are must', 'musts'], a: 0, e: 'Modal + be + V3 → must be signed.' },
  { id: 'g67', tag: 'modal', q: 'You ___ have submitted the report yesterday; the deadline was 5 p.m.', opts: ['should', 'must', 'can', 'may'], a: 0, e: 'Should have + V3 = lẽ ra nên làm.' },
  { id: 'g68', tag: 'modal', q: '___ you mind waiting a few minutes while I check the schedule?', opts: ['Would', 'Should', 'Must', 'Do'], a: 0, e: 'Would you mind + V-ing.' },
  { id: 'g69', tag: 'causative', q: 'We need to have the air conditioner ___ before summer.', opts: ['service', 'serviced', 'servicing', 'to service'], a: 1, e: 'Have something done → serviced.' },
  { id: 'g70', tag: 'causative', q: 'The new regulations made all employees ___ training.', opts: ['attend', 'to attend', 'attending', 'attended'], a: 0, e: 'Make sb do sth → attend.' },
  { id: 'g71', tag: 'reported', q: 'The receptionist asked me ___ I had made a reservation.', opts: ['that', 'if', 'what', 'which'], a: 1, e: 'Câu hỏi Yes/No gián tiếp → if.' },
  { id: 'g72', tag: 'reported', q: 'Ms. Lee said she ___ the report the day before.', opts: ['finishes', 'has finished', 'had finished', 'will finish'], a: 2, e: 'Lùi thì quá khứ hoàn thành → had finished.' },
  { id: 'g73', tag: 'subjunctive', q: 'The HR department requires that all candidates ___ a background check.', opts: ['undergo', 'undergoes', 'undergoing', 'to undergo'], a: 0, e: 'Require that S + (should) V → undergo.' },
  { id: 'g74', tag: 'subjunctive', q: 'It is important that the invoice ___ before the end of the month.', opts: ['pays', 'be paid', 'is paying', 'paid'], a: 1, e: 'Bị động giả định → be paid.' },
  { id: 'g75', tag: 'word-choice', q: 'The company plans to ___ prices by 5 percent next month.', opts: ['rise', 'raise', 'arise', 'arouse'], a: 1, e: 'Cần tân ngữ "prices" → raise.' },
  { id: 'g76', tag: 'word-choice', q: 'Please ___ me to call the client at 3 p.m.', opts: ['remember', 'remind', 'recall', 'memorize'], a: 1, e: 'Remind sb to do sth → remind.' },
  { id: 'g77', tag: 'word-choice', q: 'The new software had a significant ___ on productivity.', opts: ['affect', 'effect', 'effective', 'effectively'], a: 1, e: 'Sau tính từ cần danh từ → effect.' },
  { id: 'g78', tag: 'phrasal', q: 'The company decided to ___ the launch because of technical problems.', opts: ['put off', 'put on', 'put up', 'put out'], a: 0, e: 'Hoãn → put off.' },
  { id: 'g79', tag: 'phrasal', q: 'A team of experts was asked to ___ the cause of the accident.', opts: ['look after', 'look into', 'look for', 'look up'], a: 1, e: 'Điều tra → look into.' },
  { id: 'g80', tag: 'noun-clause', q: 'Could you tell me ___ the sales meeting begins?', opts: ['what time does', 'what time', 'when does', 'that time'], a: 1, e: 'Mệnh đề danh ngữ giữ trật tự S+V → what time.' }
];

TD.part6 = [
  {
    id: 'p6-1', title: 'Email: New branch opening', kind: 'Email',
    text: 'To: All Staff\nFrom: Sarah Mitchell, Regional Director\nSubject: New Branch in Da Nang\n\nDear Team,\n\nI am pleased to announce that our company will open a new branch in Da Nang next month. The new office [[1]] on the fifth floor of the Central Plaza building.\n\nThe branch will be managed by Mr. Nguyen Van Minh, who [[2]] with our company for over ten years. He will be supported by a team of twelve sales and customer service staff.\n\nWe are confident that the new location will help us [[3]] more customers in central Vietnam. A grand opening ceremony will be held on June 12, and all employees are welcome to attend. Please [[4]] your attendance to the HR office by June 5.\n\nBest regards,\nSarah Mitchell',
    blanks: [
      { n: 1, opts: ['locate', 'is located', 'locating', 'location'], a: 1, e: 'Câu bị động "is located" (nằm ở).' },
      { n: 2, opts: ['works', 'worked', 'has worked', 'is working'], a: 2, e: '"for over ten years" → hiện tại hoàn thành → has worked.' },
      { n: 3, opts: ['reach', 'reaches', 'reaching', 'to reach'], a: 0, e: 'Help sb (to) do sth → reach.' },
      { n: 4, opts: ['confirm', 'confirms', 'confirming', 'confirmation'], a: 0, e: 'Please + động từ nguyên mẫu → confirm.' }
    ]
  },
  {
    id: 'p6-2', title: 'Notice: Office maintenance', kind: 'Notice',
    text: 'NOTICE TO ALL EMPLOYEES\n\nPlease be advised that the air conditioning system on the third floor [[1]] this weekend for routine maintenance. The work will begin on Saturday at 7 a.m. and is expected to finish by Sunday evening.\n\nDuring this period, employees [[2]] to use the meeting rooms on the second floor if they need a cool place to work. We also recommend [[3]] the stairs instead of the elevator on Saturday morning.\n\nWe apologize for any inconvenience. If you have any questions, please contact the facilities office [[4]] extension 450.\n\nThank you for your cooperation.\nFacilities Management',
    blanks: [
      { n: 1, opts: ['will service', 'will be serviced', 'is servicing', 'services'], a: 1, e: 'Hệ thống được bảo trì (bị động), tương lai → will be serviced.' },
      { n: 2, opts: ['are encouraged', 'encourage', 'encouraging', 'have encouraged'], a: 0, e: 'Nhân viên được khuyến khích (bị động) → are encouraged.' },
      { n: 3, opts: ['use', 'to use', 'using', 'used'], a: 2, e: 'Recommend + V-ing → using.' },
      { n: 4, opts: ['in', 'at', 'on', 'by'], a: 1, e: 'Contact someone at extension ... → at.' }
    ]
  },
  {
    id: 'p6-3', title: 'Memo: Sales conference', kind: 'Memo',
    text: 'MEMORANDUM\nTo: Sales Department\nFrom: David Lee, Sales Manager\nDate: May 3\nSubject: Regional Sales Conference\n\nThe annual regional sales conference [[1]] in Singapore from June 18 to June 20. This year\'s theme is "Building Customer Trust."\n\nAll sales representatives are expected to attend. The company will cover the cost of airfare and hotel accommodation, [[2]] meals during the conference are not included.\n\nPlease [[3]] your travel documents to the HR office by May 20 so that tickets can be booked in time. If you have any dietary restrictions, [[4]] the registration form carefully.\n\nThank you,\nDavid Lee',
    blanks: [
      { n: 1, opts: ['hold', 'will be held', 'was holding', 'has held'], a: 1, e: 'Hội nghị được tổ chức (bị động), tương lai → will be held.' },
      { n: 2, opts: ['so', 'but', 'because', 'although'], a: 1, e: 'Tương phản: chi trả vé máy bay/khách sạn NHƯNG không gồm bữa ăn → but.' },
      { n: 3, opts: ['submit', 'submits', 'submitting', 'submission'], a: 0, e: 'Please + V nguyên mẫu → submit.' },
      { n: 4, opts: ['complete', 'completes', 'completing', 'to complete'], a: 0, e: 'Mệnh đề điều kiện "If you have..., complete..." → động từ nguyên mẫu.' }
    ]
  },
  {
    id: 'p6-4', title: 'Advertisement: Fitness center', kind: 'Advertisement',
    text: 'GET FIT THIS SUMMER AT RIVERSIDE FITNESS!\n\nAre you looking for a fun way to stay healthy? Join Riverside Fitness today and enjoy our modern equipment, swimming pool, and group classes. New members who sign up before June 30 will receive a 20 percent [[1]] on their first three months.\n\nOur experienced trainers are available [[2]] help you create a personal workout plan. We also offer free fitness assessments every Monday evening.\n\nDon\'t wait—spaces are limited! Visit our front desk or call 555-0174 [[3]] more information. We are open from 5 a.m. to 11 p.m., seven days a week, [[4]] you can work out whenever it suits your schedule.\n\nRiverside Fitness—your health is our priority.',
    blanks: [
      { n: 1, opts: ['discount', 'discounts', 'discounted', 'discounting'], a: 0, e: 'Cụm danh từ số ít "a 20 percent discount" → discount.' },
      { n: 2, opts: ['for', 'to', 'with', 'of'], a: 1, e: 'Available to help = sẵn sàng để giúp → to.' },
      { n: 3, opts: ['for', 'to', 'in', 'on'], a: 0, e: 'Call ... for more information → for.' },
      { n: 4, opts: ['so', 'because', 'although', 'despite'], a: 0, e: 'Kết quả: mở cửa 7 ngày nên bạn có thể tập bất cứ lúc nào → so.' }
    ]
  },
  {
    id: 'p6-5', title: 'Letter: Customer refund', kind: 'Letter',
    text: 'Dear Ms. Carter,\n\nThank you for contacting our customer service department regarding your recent order. We are sorry to hear that the coffee maker you received was damaged during shipping.\n\nWe have arranged for a replacement to be sent to you at no additional cost. It [[1]] within three business days. Once it arrives, please [[2]] the prepaid return label to send back the damaged item.\n\nWe value your continued business and [[3]] for the inconvenience. As a token of our appreciation, we have added a $20 credit to your account, [[4]] can be used on your next purchase.\n\nSincerely,\nCustomer Care Team',
    blanks: [
      { n: 1, opts: ['delivers', 'will deliver', 'will be delivered', 'is delivering'], a: 2, e: 'Hàng thay thế được giao (bị động), tương lai → will be delivered.' },
      { n: 2, opts: ['use', 'to use', 'using', 'used'], a: 0, e: 'Please + V nguyên mẫu → use.' },
      { n: 3, opts: ['apologize', 'apology', 'apologetic', 'apologizes'], a: 0, e: 'Chủ ngữ "We" cần động từ → apologize.' },
      { n: 4, opts: ['who', 'which', 'where', 'whose'], a: 1, e: 'Thay cho "$20 credit" (vật) → which.' }
    ]
  },
  {
    id: 'p6-6', title: 'Article: Work-from-home policy', kind: 'Article',
    text: 'Many companies have changed the way they work since the pandemic. A recent survey of 1,200 office workers [[1]] that flexibility is now one of the most important factors when choosing a job.\n\nAccording to the survey, nearly 60 percent of employees would prefer to work from home at least two days a week. Employers have responded by [[2]] hybrid policies that allow staff to split their time between the office and home.\n\nHowever, some managers worry that remote work may reduce teamwork. To address this concern, companies are [[3]] regular in-person meetings and team-building events. Experts suggest that clear communication and trust are [[4]] for a successful hybrid workplace.',
    blanks: [
      { n: 1, opts: ['show', 'shown', 'showed', 'showing'], a: 2, e: 'Chủ ngữ số ít "A recent survey" + câu kể kết quả khảo sát đã thực hiện → quá khứ đơn showed. "Shown" là phân từ hai (cần trợ động từ), "show" sai chia, "showing" không tạo vị ngữ.' },
      { n: 2, opts: ['adopt', 'adopting', 'adopted', 'to adopt'], a: 1, e: 'Sau giới từ "by" → V-ing → adopting.' },
      { n: 3, opts: ['hold', 'holding', 'held', 'to hold'], a: 1, e: 'Are + V-ing (tiếp diễn) → holding.' },
      { n: 4, opts: ['essence', 'essential', 'essentially', 'essentiality'], a: 1, e: 'Sau "are" cần tính từ → essential.' }
    ]
  }
];

TD.part7 = [
  {
    id: 'p7-1', title: 'Notice: Library hours', kind: 'Notice', tip: 'Câu hỏi chi tiết: tìm từ khóa về thời gian và địa điểm.',
    docs: [{ label: '', text: 'CITY LIBRARY – TEMPORARY CHANGE IN OPENING HOURS\n\nFrom July 1 to August 15, the City Library will be open from 9:00 a.m. to 6:00 p.m. on weekdays. During this period, the library will be closed on Saturdays and Sundays for building improvements.\n\nThe book return box at the main entrance will remain available 24 hours a day. All items returned during the closure will not be charged late fees.\n\nThe children\'s reading room on the second floor will be closed from July 10 to July 20 for new carpet installation. Story time sessions will be moved to the community hall next door.\n\nWe appreciate your patience and look forward to welcoming you back to an improved library.' }],
    questions: [
      { q: 'What is the purpose of the notice?', opts: ['To announce new library books.', 'To inform visitors of temporary changes to library hours.', 'To advertise a story time event.', 'To announce the library\'s permanent weekend closure.'], a: 1, e: 'Thông báo về thay đổi giờ mở cửa tạm thời trong mùa hè.' },
      { q: 'What will happen to late fees during the closure?', opts: ['They will be increased.', 'They will not be charged for items returned during the closure.', 'They will be paid online.', 'They will be doubled for items returned late.'], a: 1, e: 'Bài viết nói "will not be charged late fees".' },
      { q: 'Where will story time sessions be held from July 10 to July 20?', opts: ['On the second floor.', 'In the community hall next door.', 'At the main entrance.', 'In the children\'s reading room.'], a: 1, e: 'Các buổi kể chuyện chuyển sang community hall bên cạnh.' }
    ]
  },
  {
    id: 'p7-2', title: 'Email: Conference registration', kind: 'Email', tip: 'Email công việc: chú ý người gửi, người nhận và yêu cầu hành động.',
    docs: [{ label: '', text: 'To: Daniel Kim <dkim@brightwave.com>\nFrom: Events Team <events@techsummit.org>\nSubject: Your Registration for Tech Summit 2026\n\nDear Mr. Kim,\n\nThank you for registering for Tech Summit 2026, which will be held on September 14–15 at the Harbor Convention Center. Your registration has been confirmed for the full two-day pass.\n\nPlease collect your badge at the registration desk on the first floor between 8:00 and 9:00 a.m. on September 14. A valid photo ID is required. If you plan to attend the evening networking dinner on September 14, please add it to your registration profile by September 10.\n\nA digital copy of the program is available on our website. We look forward to seeing you in September.\n\nBest regards,\nEvents Team' }],
    questions: [
      { q: 'Why was the email sent?', opts: ['To invite Mr. Kim to speak at the summit.', 'To confirm Mr. Kim\'s registration and give event information.', 'To cancel Mr. Kim\'s registration.', 'To request payment of the registration fee.'], a: 1, e: 'Email xác nhận đăng ký và hướng dẫn nhận badge, dinner.' },
      { q: 'What is required to collect the badge?', opts: ['A printed ticket.', 'A valid photo ID.', 'A credit card.', 'A copy of the program.'], a: 1, e: 'Cần "a valid photo ID".' },
      { q: 'What must Mr. Kim do by September 10?', opts: ['Pay the registration fee.', 'Book a hotel room.', 'Add the networking dinner to his profile.', 'Pick up his badge at the registration desk.'], a: 2, e: 'Nếu muốn tham dự bữa tối, cần thêm vào hồ sơ trước 10/9.' }
    ]
  },
  {
    id: 'p7-3', title: 'Advertisement: Office furniture sale', kind: 'Advertisement', tip: 'Quảng cáo: chú ý mức giảm giá, thời hạn và điều kiện.',
    docs: [{ label: '', text: 'SUMMER SALE AT WORKSPACE PLUS!\n\nUpgrade your office before the busy season! From June 1 to June 15, save up to 25 percent on selected office furniture at Workspace Plus.\n\n• Ergonomic chairs: 25% off\n• Standing desks: 20% off\n• Conference tables: 15% off\n• Free delivery on all orders over $500\n\nMembers of our Business Rewards program receive an additional 5% discount on every purchase. Not a member yet? Sign up for free at the checkout counter.\n\nOrders placed before June 10 will be delivered before June 30. For orders placed after June 10, delivery may take up to three weeks.\n\nVisit our showroom on Elm Street or shop online at www.workspaceplus.com.' }],
    questions: [
      { q: 'What is offered on standing desks?', opts: ['A 15% discount.', 'A 20% discount.', 'A 25% discount.', 'A 30% discount.'], a: 1, e: 'Standing desks: 20% off.' },
      { q: 'How can customers receive an additional 5% discount?', opts: ['By ordering online.', 'By joining the Business Rewards program.', 'By spending over $500.', 'By visiting the showroom on Elm Street.'], a: 1, e: 'Thành viên Business Rewards được giảm thêm 5%.' },
      { q: 'What is true about delivery?', opts: ['Delivery is always free.', 'Orders placed before June 10 will arrive before June 30.', 'Orders placed after June 10 arrive in two days.', 'Orders placed before June 10 will arrive in two days.'], a: 1, e: 'Đơn trước 10/6 giao trước 30/6; sau 10/6 có thể tới 3 tuần.' }
    ]
  },
  {
    id: 'p7-4', title: 'Article: Remote work trend', kind: 'Article', tip: 'Bài báo: câu hỏi suy luận cần đọc kỹ đoạn liên quan.',
    docs: [{ label: '', text: 'THE RISE OF HYBRID WORK\n\nFive years ago, most office employees commuted to work five days a week. Today, according to a recent study by the Global Workplace Institute, nearly half of office-based companies allow employees to work from home at least two days a week.\n\nThe study surveyed 850 managers across ten countries. It found that companies offering flexible work arrangements reported higher employee satisfaction and lower turnover. However, some managers noted that new employees sometimes struggle to learn company culture when they rarely work in the office.\n\nTo solve this problem, many firms have introduced mentorship programs that pair new hires with experienced colleagues. These programs include regular video calls and monthly in-person meetings. According to Dr. Elena Rossi, who led the study, "The most successful companies are not those that force everyone back to the office, but those that design purposeful in-person time."' }],
    questions: [
      { q: 'What did the study find about companies offering flexible work?', opts: ['They had higher employee satisfaction and lower turnover.', 'They spent more money on office space.', 'They had difficulty hiring new staff.', 'They reduced the number of managers.'], a: 0, e: 'Các công ty linh hoạt có mức hài lòng cao hơn và tỷ lệ nghỉ việc thấp hơn.' },
      { q: 'What problem do some new employees face when working remotely?', opts: ['They earn lower salaries.', 'They find it harder to learn company culture.', 'They have too many video calls.', 'They receive less feedback from managers.'], a: 1, e: 'Nhân viên mới gặp khó khăn trong việc học văn hóa công ty.' },
      { q: 'What is Dr. Rossi\'s opinion?', opts: ['All employees should return to the office full-time.', 'Companies should design meaningful in-person time rather than force office attendance.', 'Remote work should be completely eliminated.', 'New hires should visit the office every day.'], a: 1, e: 'Bà nói công ty thành công là công ty thiết kế thời gian gặp mặt có mục đích, không phải ép mọi người quay lại văn phòng.' },
      { q: 'The word "turnover" in paragraph 2 is closest in meaning to ___.', opts: ['the rate at which employees leave a company', 'the amount of money a company earns', 'the number of hours employees work', 'The number of new employees hired.'], a: 0, e: 'Turnover = tỷ lệ nhân viên nghỉ việc/rời công ty.' }
    ]
  },
  {
    id: 'p7-5', title: 'Memo: New expense policy', kind: 'Memo', tip: 'Memo nội bộ: chú ý ngày hiệu lực và quy trình mới.',
    docs: [{ label: '', text: 'MEMORANDUM\nTo: All Employees\nFrom: Finance Department\nDate: August 20\nSubject: Updated Travel Expense Policy\n\nEffective September 1, all travel expense claims must be submitted through the online ExpensePro system. Paper forms will no longer be accepted.\n\nEmployees should submit claims within 14 days of returning from a business trip. Receipts are required for all expenses over $25. Hotel and airfare expenses must be approved by a department manager before the trip is booked.\n\nPlease note that the daily meal allowance has been increased from $40 to $50. However, alcoholic beverages remain non-reimbursable.\n\nTraining sessions on ExpensePro will be held on August 26 and August 28 at 2 p.m. in Conference Room B. Attendance is recommended for anyone who regularly travels for work.' }],
    questions: [
      { q: 'What change will take effect on September 1?', opts: ['A new online expense claim system will be required.', 'The daily meal allowance will be reduced.', 'Paper receipts will no longer be needed.', 'Hotel expenses will no longer need manager approval.'], a: 0, e: 'Từ 1/9, mọi yêu cầu chi phí phải nộp qua ExpensePro.' },
      { q: 'How much is the new daily meal allowance?', opts: ['$25.', '$40.', '$50.', '$60.'], a: 2, e: 'Tăng từ $40 lên $50.' },
      { q: 'Who is encouraged to attend the training sessions?', opts: ['All new employees.', 'Employees who travel regularly for work.', 'Only department managers.', 'All employees who approve travel expenses.'], a: 1, e: 'Khuyến khích người thường xuyên đi công tác tham dự.' }
    ]
  },
  {
    id: 'p7-6', title: 'Double passage: Job posting & application', kind: 'Double passage', tip: 'Đoạn đôi: đọc câu hỏi trước, xác định thông tin nằm ở tài liệu nào.',
    docs: [
      { label: 'Document 1', text: 'MARKETING ASSISTANT – FULL-TIME\nBrightWave Media is seeking a marketing assistant to join our growing team in Ho Chi Minh City.\n\nResponsibilities:\n• Support the marketing manager with social media campaigns\n• Prepare weekly reports on online engagement\n• Coordinate with designers and external partners\n\nRequirements:\n• Bachelor\'s degree in marketing, communications, or a related field\n• At least one year of experience in a similar role\n• Strong written and verbal English skills\n\nInterested candidates should send a resume and cover letter to hr@brightwave.com by October 15.' },
      { label: 'Document 2', text: 'From: Linh Tran <linh.tran@email.com>\nTo: hr@brightwave.com\nDate: October 10\nSubject: Application for Marketing Assistant\n\nDear Hiring Manager,\n\nI am writing to apply for the Marketing Assistant position advertised on your website. I graduated from RMIT University with a degree in communications in 2024. For the past 18 months, I have worked as a social media coordinator at a small retail company, where I managed our Facebook and Instagram accounts and prepared monthly performance reports.\n\nI am fluent in English and Vietnamese and have experience working with graphic designers. I have attached my resume and cover letter. I would welcome the opportunity to discuss my application.\n\nSincerely,\nLinh Tran' }
    ],
    questions: [
      { q: 'What is one requirement for the Marketing Assistant position?', opts: ['A master\'s degree.', 'At least one year of relevant experience.', 'Experience working abroad.', 'A degree in graphic design.'], a: 1, e: 'Yêu cầu ít nhất 1 năm kinh nghiệm ở vị trí tương tự.' },
      { q: 'When did Ms. Tran graduate from university?', opts: ['In 2022.', 'In 2023.', 'In 2024.', 'In 2020.'], a: 2, e: 'Cô tốt nghiệp RMIT năm 2024.' },
      { q: 'Why is Ms. Tran writing the email?', opts: ['To apply for the Marketing Assistant position.', 'To complain about a job advertisement.', 'To ask for a scholarship.', 'To recommend a candidate for the position.'], a: 0, e: 'Cô viết thư ứng tuyển vị trí Marketing Assistant.' },
      { q: 'What does Ms. Tran do in her current job?', opts: ['She designed websites.', 'She manages social media accounts and prepares reports.', 'She works as a receptionist.', 'She leads the marketing team at BrightWave Media.'], a: 1, e: 'Cô làm social media coordinator, quản lý Facebook/Instagram và làm báo cáo hiệu suất hằng tháng ("For the past 18 months, I have worked as a social media coordinator…").' }
    ]
  },
  {
    id: 'p7-7', title: 'Double passage: Hotel booking & invoice', kind: 'Double passage', tip: 'Đối chiếu thông tin giữa email đặt phòng và hóa đơn để tìm điểm khác biệt.',
    docs: [
      { label: 'Document 1', text: 'From: Reservations <booking@grandpalacehotel.com>\nTo: Mark Evans <mark.evans@nortech.com>\nSubject: Booking Confirmation – #GH-4471\n\nDear Mr. Evans,\n\nWe are pleased to confirm your reservation at the Grand Palace Hotel.\n\nCheck-in: November 3\nCheck-out: November 6 (3 nights)\nRoom type: Deluxe King – $180 per night\nGuests: 1\n\nYour reservation includes complimentary breakfast and Wi-Fi. Airport shuttle service is available for $25 per person, one way. Please let us know at least 24 hours in advance if you would like to use it.\n\nCancellations made less than 48 hours before check-in will be charged one night\'s stay.\n\nWe look forward to welcoming you.\nGrand Palace Hotel Reservations' },
      { label: 'Document 2', text: 'GRAND PALACE HOTEL – INVOICE\nGuest: Mark Evans\nConfirmation: #GH-4471\n\nRoom charges (3 nights × $180) ......... $540\nBreakfast ............................... $0\nWi-Fi ................................... $0\nAirport shuttle (1 person, one way) ..... $25\nTaxes and fees .......................... $56\nTOTAL ................................... $621\n\nPayment method: Corporate credit card ending 8842\nStatus: PAID' }
    ],
    questions: [
      { q: 'How many nights will Mr. Evans stay at the hotel?', opts: ['Two nights.', 'Three nights.', 'Four nights.', 'Five nights.'], a: 1, e: 'Check-in 3/11, check-out 6/11 → 3 đêm.' },
      { q: 'What is included in the room rate at no extra charge?', opts: ['Airport shuttle.', 'Breakfast and Wi-Fi.', 'Parking.', 'A room upgrade.'], a: 1, e: 'Email xác nhận gồm bữa sáng và Wi-Fi miễn phí.' },
      { q: 'What does the invoice show that was NOT included in the room rate?', opts: ['Breakfast.', 'Wi-Fi.', 'Airport shuttle.', 'A city tour.'], a: 2, e: 'Hóa đơn tính $25 cho airport shuttle.' },
      { q: 'When would Mr. Evans be charged one night\'s stay if he canceled?', opts: ['Any time before check-in.', 'More than 48 hours before check-in.', 'Less than 48 hours before check-in.', 'Cancellations are never charged.'], a: 2, e: 'Hủy trong vòng 48 giờ trước khi nhận phòng bị tính 1 đêm.' }
    ]
  },
  {
    id: 'p7-8', title: 'Notice: Factory tour', kind: 'Notice', tip: 'Thông báo sự kiện: chú ý đối tượng, thời gian, yêu cầu an toàn.',
    docs: [{ label: '', text: 'VISITOR GUIDELINES – NORTECH MANUFACTURING PLANT\n\nThank you for your interest in touring our production facility. Public tours are offered every Wednesday at 10 a.m. and 2 p.m. Each tour lasts approximately 90 minutes and is limited to 15 visitors.\n\nAll visitors must register at least two days in advance by calling our visitor center at 555-0192. Please arrive 15 minutes before your tour begins to complete a short safety briefing.\n\nFor safety reasons, visitors must wear closed-toe shoes and long pants. Safety glasses and helmets will be provided free of charge. Photography is not permitted inside the production area.\n\nThe tour is not recommended for children under 12. Visitors with mobility issues should inform us when registering so that we can arrange an accessible route.' }],
    questions: [
      { q: 'How often are public tours offered?', opts: ['Every day.', 'Every Wednesday.', 'Once a month.', 'Twice a month.'], a: 1, e: 'Tour công khai vào thứ Tư hằng tuần lúc 10h và 14h.' },
      { q: 'What must visitors bring or wear?', opts: ['Their own safety helmet.', 'Closed-toe shoes and long pants.', 'A camera.', 'Their own safety glasses.'], a: 1, e: 'Phải mang giày kín mũi và quần dài; kính/ mũ bảo hộ được cấp.' },
      { q: 'What should visitors with mobility issues do?', opts: ['Arrive an hour early.', 'Call the visitor center when registering.', 'Take a shorter tour.', 'Email the visitor center at least a week in advance.'], a: 1, e: 'Thông báo khi đăng ký để sắp xếp lộ trình phù hợp.' }
    ]
  },
  {
    id: 'p7-9', title: 'Article: Electric vehicle charging', kind: 'Article', tip: 'Bài báo khoa học/kinh doanh: chú ý số liệu và quan điểm của chuyên gia.',
    docs: [{ label: '', text: 'CITIES INVEST IN ELECTRIC VEHICLE CHARGING\n\nAs the number of electric vehicles on the road continues to grow, cities around the world are racing to install public charging stations. According to the International Energy Agency, there were more than 5 million public charging points worldwide in 2025, up from about 1.3 million in 2020.\n\nDespite this rapid growth, many drivers still worry about "range anxiety"—the fear of running out of battery before reaching a charger. To address this, some cities now require new apartment buildings to include charging points in at least 20 percent of their parking spaces.\n\nPrivate companies are also investing in fast-charging networks along major highways. A recent report by AutoTrends found that the average time to charge a car to 80 percent has fallen from 45 minutes to under 25 minutes in the past five years. However, experts note that expanding the electricity grid remains a major challenge, especially in areas where power supplies are already stretched.' }],
    questions: [
      { q: 'What is the main topic of the article?', opts: ['The history of electric cars.', 'The expansion of electric vehicle charging infrastructure.', 'How to buy an electric vehicle.', 'How to reduce electricity bills.'], a: 1, e: 'Bài nói về việc mở rộng trạm sạc xe điện.' },
      { q: 'What is "range anxiety"?', opts: ['Worry about running out of battery before reaching a charger.', 'The high cost of electric vehicles.', 'The noise made by charging stations.', 'The time it takes to charge a car to 80 percent.'], a: 0, e: 'Nỗi lo hết pin trước khi tới trạm sạc.' },
      { q: 'According to AutoTrends, how has charging time changed?', opts: ['It has increased from 25 to 45 minutes.', 'It has fallen from 45 minutes to under 25 minutes.', 'It has stayed the same.', 'It has fallen from 60 minutes to 45 minutes.'], a: 1, e: 'Thời gian sạc tới 80% giảm từ 45 phút xuống dưới 25 phút.' },
      { q: 'What challenge do experts mention?', opts: ['Fewer people are buying electric cars.', 'Expanding the electricity grid.', 'The price of parking spaces.', 'Training enough charging station technicians.'], a: 1, e: 'Mở rộng lưới điện vẫn là thách thức lớn.' }
    ]
  },
  {
    id: 'p7-10', title: 'Double passage: Seminar & schedule change', kind: 'Double passage', tip: 'Đoạn đôi: câu hỏi thường yêu cầu kết hợp thông tin từ cả hai tài liệu.',
    docs: [
      { label: 'Document 1', text: 'WESTLAKE BUSINESS SEMINAR – ORIGINAL SCHEDULE\nDate: Saturday, March 8\nLocation: Westlake Hotel, Ballroom A\n\n9:00 a.m. – Registration and welcome coffee\n9:30 a.m. – Keynote: "Leading Teams in a Changing Workplace" – Dr. Anna Patel\n11:00 a.m. – Workshop 1: Effective Business Writing – James Cole\n12:30 p.m. – Lunch (included)\n2:00 p.m. – Workshop 2: Negotiation Skills – Rachel Wong\n4:00 p.m. – Closing remarks' },
      { label: 'Document 2', text: 'From: Seminar Coordinator <events@westlakebusiness.org>\nTo: All Registered Participants\nDate: March 3\nSubject: Important Update – March 8 Seminar\n\nDear Participants,\n\nPlease note the following changes to the seminar schedule:\n\n1. Dr. Patel\'s flight has been delayed, so her keynote will now begin at 10:15 a.m. instead of 9:30 a.m. Registration will remain open until 10:00 a.m.\n2. Workshop 1 will start at 11:15 a.m. and run for 75 minutes.\n3. Due to the new timing, the lunch break will be shortened to 45 minutes, starting at 12:45 p.m.\n4. Workshop 2 and the closing remarks will take place as originally planned.\n\nWe apologize for any inconvenience and thank you for your understanding.\n\nSeminar Coordinator' }
    ],
    questions: [
      { q: 'Why was the keynote speech time changed?', opts: ['Dr. Patel\'s flight was delayed.', 'The hotel ballroom was double-booked.', 'Fewer people registered.', 'Dr. Patel requested a later time to finish another event.'], a: 0, e: 'Email nói chuyến bay của diễn giả bị hoãn.' },
      { q: 'When will Workshop 1 begin under the new schedule?', opts: ['At 11:00 a.m.', 'At 11:15 a.m.', 'At 11:45 a.m.', 'At 10:15 a.m.'], a: 1, e: 'Workshop 1 bắt đầu lúc 11:15 sáng.' },
      { q: 'How long will the lunch break be?', opts: ['30 minutes.', '45 minutes.', '60 minutes.', '75 minutes.'], a: 1, e: 'Thời gian nghỉ trưa rút ngắn còn 45 phút.' },
      { q: 'Which part of the seminar remains unchanged?', opts: ['Registration time.', 'Workshop 1.', 'Workshop 2 and closing remarks.', 'Lunch break.'], a: 2, e: 'Workshop 2 và lời kết vẫn diễn ra như dự kiến.' }
    ]
  }
];
