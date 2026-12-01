// Personal focus vocabulary for words that surfaced as bottlenecks in lessons
// and formal/news reading. See docs/curriculum/custom-vocabulary.md before editing.
//
// IMPORTANT: entries are definitions, not a second copy of the canonical deck.
// resolveCustomVocabulary() reuses an existing lesson card (and therefore its
// permanent id / SRS history) whenever the Indonesian form already exists.

const normalizeForm = value => String(value || '')
  .toLocaleLowerCase('id')
  .normalize('NFKD')
  .replace(/[’']/g, '')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

const slug = value => normalizeForm(value).replace(/\s+/g, '-');

// One word makes one card per fixed direction (two in Random).
export const MAX_ACTIVE_STRUGGLE_WORDS = 100;
export const FOCUS_LIMIT_KEY = 'indonesian-study-focus-top100-v1';
export const focusLimitEnabled = storage => storage?.getItem(FOCUS_LIMIT_KEY) !== 'false';
export const FOCUS_TOPIC_IDS = { active: 'id-focus-struggling', completed: 'id-focus-completed' };

export const ACTIVE_STRUGGLE_WORDS = [
  { id: 'id-focus-anggota', form: 'anggota', meaning: 'member', pos: 'noun', register: 'neutral', kind: 'root', section: 'reading', source: 'library notice, Nov 29', example: 'Setiap anggota boleh meminjam tiga buku.', note: 'Anggota perpustakaan = library member; setiap anggota = each member, not each area.' },
  { id: 'id-focus-mengajukan', form: 'mengajukan', meaning: 'to submit; put forward', pos: 'verb', register: 'formal', kind: 'derived', root: 'aju', section: 'reading', source: 'library notice, Nov 29', example: 'Saya mengajukan permohonan perpanjangan.', note: 'Submit an application/request; submission does not mean approval.' },
  { id: 'id-focus-pemakaian', form: 'pemakaian', meaning: 'use; usage', pos: 'noun', register: 'neutral', kind: 'derived', root: 'pakai', section: 'everyday', source: 'computer recommendation writing, Dec 1', example: 'Pilih komputer yang cocok untuk pemakaian sehari-hari.', note: 'Pemakaian = use; pakaian = clothing. Untuk kebutuhanmu = for your needs.' },
  { id: 'id-focus-kebutuhan', form: 'kebutuhan', meaning: 'need; requirement', pos: 'noun', register: 'neutral', kind: 'derived', root: 'butuh', section: 'everyday', source: 'computer recommendation writing, Dec 1', example: 'Pastikan kapasitasnya cukup untuk kebutuhanmu.', note: 'Kebutuhanmu = your needs; cukup untuk ... = enough for ...' },
  { id: 'id-focus-menurut', form: 'menurut', meaning: 'according to; in the opinion of', pos: 'preposition', register: 'neutral', kind: 'derived', root: 'turut', section: 'everyday', source: 'used-camera reading, Dec 1', example: 'Menurut saya, harganya masuk akal.', note: 'Menurutnya = in his/her opinion or according to him/her; not necessarily an independently established fact.' },
  { id: 'id-focus-wajib', form: 'wajib', meaning: 'required; compulsory; must', pos: 'adjective / auxiliary', register: 'formal', kind: 'root', section: 'reading', source: 'museum notice, Dec 1', example: 'Pengunjung wajib menunjukkan bukti pendaftaran.', note: 'An obligation, stronger than a suggestion (menyarankan).' },
  { id: 'id-focus-bukti', form: 'bukti', meaning: 'proof; evidence', pos: 'noun', register: 'neutral', kind: 'root', section: 'reading', source: 'museum notice, Dec 1', example: 'Tunjukkan bukti pendaftaran di pintu masuk.', note: 'Bukti pendaftaran = proof of registration.' },
  { id: 'id-focus-pendaftaran', form: 'pendaftaran', meaning: 'registration; enrollment', pos: 'noun', register: 'formal', kind: 'derived', root: 'daftar', section: 'reading', source: 'museum notice, Dec 1', example: 'Pendaftaran dibuka pada hari Jumat.', note: 'Mendaftar = register; bukti pendaftaran = proof of registration.' },
  { id: 'id-focus-pinjaman', form: 'pinjaman', meaning: 'loan; something borrowed', pos: 'noun', register: 'neutral', kind: 'derived', root: 'pinjam', section: 'reading', source: 'international bank news, Dec 1', example: 'Bank menyediakan pinjaman untuk perusahaan.', note: 'Pinjaman is a noun; meminjam = borrow; meminjamkan = lend.' },
  { id: 'id-focus-keamanan', form: 'keamanan', meaning: 'security; safety', pos: 'noun', register: 'neutral', kind: 'derived', root: 'aman', section: 'reading', source: 'driver-license news, Dec 1', example: 'Kartu baru memiliki fitur keamanan tambahan.', note: 'Fitur keamanan = security features; aman = safe/secure.' },
  { id: 'id-focus-surat-izin-mengemudi', form: 'surat izin mengemudi', meaning: 'driver’s license (SIM)', pos: 'noun phrase', register: 'formal', kind: 'derived', root: 'izin / kemudi', section: 'reading', source: 'driver-license news, Dec 1', example: 'Surat izin mengemudi saya masih berlaku.', note: 'A fixed administrative term, abbreviated SIM; not a generic official letter.' },
  { id: 'id-focus-berlaku', form: 'berlaku', meaning: 'valid; in effect; to apply', pos: 'verb', register: 'neutral', kind: 'derived', root: 'laku', section: 'reading', source: 'transport/licensing news, Nov 28 and Dec 1', example: 'Kartu lama tetap berlaku sampai tanggal kedaluwarsa.', note: 'Tetap berlaku = remains valid; inferred from context Dec 1 after the Nov 28 gap, so keep for independent retrieval.' },
  { id: 'id-focus-peminjaman', form: 'peminjaman', meaning: 'borrowing; a loan transaction', pos: 'noun', register: 'formal', kind: 'derived', root: 'pinjam', section: 'reading', source: 'library notice, Nov 29', example: 'Perpanjangan peminjaman harus diajukan sebelum batas waktu.', note: 'Peminjaman = borrowing/loan; pengembalian = return. Keep the deadline attached to the correct action.' },
  { id: 'id-focus-pemberitahuan', form: 'pemberitahuan', meaning: 'notification; notice', pos: 'noun', register: 'formal', kind: 'derived', root: 'beri tahu', section: 'reading', source: 'library notice, Nov 29', example: 'Anggota akan menerima pemberitahuan melalui email.', note: 'Memberi tahu = inform; pemberitahuan = notification.' },
  { id: 'id-focus-memenuhi', form: 'memenuhi', meaning: 'to fulfill; meet; fill', pos: 'verb', register: 'neutral', kind: 'derived', root: 'penuh', section: 'reading', source: 'regulatory/licensing news, Nov 28 and Dec 1', example: 'Pemohon harus memenuhi semua syarat.', note: 'Memenuhi syarat = meet requirements. Also: memenuhi ruangan = fill a room.' },
  // December 1 review: missed meanings/retrievals in assessed Nov 27–Dec 1 work.
  { id: 'id-focus-meminjamkan', form: 'meminjamkan', meaning: 'to lend something to someone', pos: 'verb', register: 'neutral', kind: 'derived', root: 'pinjam', section: 'everyday', source: 'cold vocabulary retrieval, Nov 29 and Dec 1', example: 'Saya meminjamkan buku ini kepada teman saya.', note: 'The subject lends; meminjam = borrow. Casual: minjemin. Saya meminjam buku dari teman = I borrow a book from a friend.' },
  { id: 'id-focus-membungkus', form: 'membungkus', meaning: 'to wrap; pack something', pos: 'verb', register: 'neutral', kind: 'derived', root: 'bungkus', section: 'everyday', source: 'cold vocabulary retrieval, Dec 1', example: 'Saya membungkus hadiah untuk teman saya.', note: 'Casual: bungkus. Hadiahnya dibungkus = the gift is wrapped.' },
  { id: 'id-focus-mengembalikan', form: 'mengembalikan', meaning: 'to return something; give something back', pos: 'verb', register: 'neutral', kind: 'derived', root: 'kembali', section: 'everyday', source: 'cold vocabulary retrieval, Nov 27', example: 'Saya harus mengembalikan buku ke perpustakaan.', note: 'Casual: balikin. Membalikkan = turn something over; kembali = come/go back.' },
  { id: 'id-focus-menerima', form: 'menerima', meaning: 'to receive; accept', pos: 'verb', register: 'neutral', kind: 'derived', root: 'terima', section: 'everyday', source: 'package reading, Nov 27', example: 'Andi menerima paket untuk tetangganya.', note: 'The subject receives it. Mengirim = send; penerima = recipient; pengirim = sender.' },
  { id: 'id-focus-mengetuk', form: 'mengetuk', meaning: 'to knock on; tap', pos: 'verb', register: 'neutral', kind: 'derived', root: 'ketuk', section: 'everyday', source: 'package reading, Nov 27', example: 'Tetangga mengetuk pintu.', note: 'Pintu diketuk oleh tetangga = the door is knocked on by the neighbor. Diketuk does not mean closed.' },
  { id: 'id-focus-mengukur', form: 'mengukur', meaning: 'to measure something', pos: 'verb', register: 'neutral', kind: 'derived', root: 'ukur', section: 'everyday', source: 'cold vocabulary near-form, Nov 28', example: 'Kami mengukur kamar sebelum membeli meja.', note: 'Active mengukur; passive diukur; noun ukuran = size/measurement. Diukuran mixes two different forms.' },
  { form: 'membereskan', meaning: 'to tidy up; put something in order', pos: 'verb', register: 'neutral', kind: 'derived', root: 'beres', section: 'everyday', source: 'sentence writing, Nov 28', note: 'Casual: beresin. Saya membereskan kamar = I tidy the room; kamarnya dibereskan = the room is tidied. Beres = done/in order.' },
  { id: 'id-focus-membantu', form: 'membantu', meaning: 'to help; assist', pos: 'verb', register: 'neutral', kind: 'derived', root: 'bantu', section: 'everyday', source: 'sentence writing, Nov 28', example: 'Beberapa orang membantu saya membereskan ruangan.', note: 'Casual: bantu. Membantu seseorang melakukan sesuatu = help someone do something.' },
  { form: 'sebelum', meaning: 'before', pos: 'conjunction / preposition', register: 'neutral', kind: 'root', section: 'everyday', source: 'sentence writing and voice sequencing, Nov 29', note: 'Sebelum tidur = before sleeping. Belum tidur = not asleep yet. Setelah = after.' },
  { id: 'id-focus-waktu-luang', form: 'waktu luang', meaning: 'free time; spare time', pos: 'noun phrase', register: 'neutral', kind: 'root', section: 'everyday', source: 'availability sentence writing, Nov 29', example: 'Kamu punya waktu luang besok sore?', note: 'For availability: Kalau kamu ada waktu / Kalau kamu senggang. Libur means a holiday/day off, not necessarily being available.' },
  { id: 'id-focus-hadiah', form: 'hadiah', meaning: 'gift; present; prize', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'word-choice correction, Nov 29', example: 'Saya membeli hadiah untuk teman saya.', note: 'Oleh-oleh = something brought back from a trip; hadiah is the general word for a gift.' },
  { id: 'id-focus-periksa', form: 'periksa', meaning: 'check; examine; inspect', pos: 'verb', register: 'neutral', kind: 'root', section: 'everyday', source: 'computer recommendation writing, Dec 1', example: 'Periksa kapasitas penyimpanannya sebelum membeli.', note: 'Full active verb: memeriksa. Periksa dulu = check first. Use periksa, not pereksa.' },
  { id: 'id-focus-mengganti', form: 'mengganti', meaning: 'to replace; change something', pos: 'verb', register: 'neutral', kind: 'derived', root: 'ganti', section: 'everyday', source: 'password/computer sentence writing, Nov 29–Dec 1', example: 'Saya mengganti kata sandi di HP ibu saya.', note: 'Casual: ganti. Gantian = take turns, not replace. Double g in mengganti; mengubah = alter something.' },
  { id: 'id-focus-masuk-akal', form: 'masuk akal', meaning: 'to make sense; reasonable', pos: 'adjectival phrase', register: 'neutral', kind: 'root', section: 'everyday', source: 'used-camera reading, Dec 1', example: 'Menurut saya, harga kamera itu masuk akal.', note: 'A fixed expression: literally entering reason, but meaning reasonable/sensible.' },
  { id: 'id-focus-panitia', form: 'panitia', meaning: 'organizing committee; organizers', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'church-meal reading, Nov 30', example: 'Salah satu panitia menghubungi restoran.', note: 'Salah satu panitia often means one of the organizers in everyday usage.' },
  { id: 'id-focus-mengatur', form: 'mengatur', meaning: 'to arrange; organize; regulate', pos: 'verb', register: 'neutral', kind: 'derived', root: 'atur', section: 'everyday', source: 'church-meal reading, Nov 30', example: 'Kami mengatur meja sebelum tamu datang.', note: 'Mengatur meja = arrange tables; mengukur meja = measure tables. Casual: ngatur.' },
  { id: 'id-focus-memutar', form: 'memutar', meaning: 'to turn; go around; play a recording', pos: 'verb', register: 'neutral', kind: 'derived', root: 'putar', section: 'everyday', source: 'New York voice conversation, Nov 29', example: 'Kami harus memutar karena jalan ditutup.', note: 'In a travel narrative: go around/take a detour. Memutar musik = play music; meaning depends on the object/context.' },
  { form: 'permohonan', meaning: 'application; formal request', pos: 'noun', register: 'formal', kind: 'derived', root: 'mohon', section: 'reading', source: 'library notice, Nov 29', note: 'Mengajukan permohonan = submit an application/request. Notice who must submit it and what is being requested.' },
  { id: 'id-focus-perpanjangan', form: 'perpanjangan', meaning: 'extension; renewal', pos: 'noun', register: 'formal', kind: 'derived', root: 'panjang', section: 'reading', source: 'library notice, Nov 29', example: 'Anggota dapat mengajukan perpanjangan peminjaman.', note: 'Perpanjangan peminjaman = loan renewal/extension; not returning a borrowed item.' },
  { id: 'id-focus-pengembalian', form: 'pengembalian', meaning: 'return; returning something', pos: 'noun', register: 'formal', kind: 'derived', root: 'kembali', section: 'reading', source: 'library notice, Nov 29', example: 'Batas waktu pengembalian buku adalah hari Senin.', note: 'Batas waktu pengembalian = return deadline. Mengembalikan = give back; peminjaman = borrowing/loan.' },
  { id: 'id-focus-sebagian-besar', form: 'sebagian besar', meaning: 'most; the majority of', pos: 'quantifier phrase', register: 'neutral', kind: 'derived', root: 'bagian', section: 'reading', source: 'repeated news reading gaps, Nov 15, 27 and 30', example: 'Sebagian besar penumpang tiba tepat waktu.', note: 'Most passengers, not one large passenger/group. Sebagian = some/a portion; sebagian besar = most.' },
  { id: 'id-focus-memperoleh', form: 'memperoleh', meaning: 'to obtain; acquire; receive', pos: 'verb', register: 'formal', kind: 'derived', root: 'peroleh', section: 'reading', source: 'regulatory/finance news, Nov 28 and Dec 1', example: 'Perusahaan itu memperoleh persetujuan awal.', note: 'Memperoleh pendanaan = obtain funding. Identify who obtains what.' },
  { id: 'id-focus-persetujuan', form: 'persetujuan', meaning: 'approval; consent; agreement', pos: 'noun', register: 'formal', kind: 'derived', root: 'setuju', section: 'reading', source: 'regulatory news, Nov 28', example: 'Persetujuan awal belum berarti izin penuh.', note: 'Persetujuan prinsip/awal = in-principle/preliminary approval; not necessarily a full license. Disetujui = approved.' },
  { id: 'id-focus-memenuhi-persyaratan', form: 'memenuhi persyaratan', meaning: 'to meet the requirements', pos: 'verb phrase', register: 'formal', kind: 'derived', root: 'penuh / syarat', section: 'reading', source: 'regulatory/licensing news, Nov 28 and Dec 1', example: 'Pemohon harus memenuhi persyaratan yang ditetapkan.', note: 'Harus memenuhi = must meet; telah memenuhi = has met. A requirement does not imply it has already been met.' },
  { id: 'id-focus-menyediakan', form: 'menyediakan', meaning: 'to provide; make available', pos: 'verb', register: 'neutral', kind: 'derived', root: 'sedia', section: 'reading', source: 'travel/finance news, Nov 30 and Dec 1', example: 'Bank itu menyediakan pinjaman untuk perusahaan.', note: 'Menyediakan pinjaman = provide loans. Identify the provider and recipient; menyediakan differs from menyiapkan (prepare).' },
  { id: 'id-focus-pendanaan', form: 'pendanaan', meaning: 'funding; financing', pos: 'noun', register: 'formal', kind: 'derived', root: 'dana', section: 'reading', source: 'public-health/finance news, Nov 30 and Dec 1', example: 'Proyek itu masih membutuhkan pendanaan.', note: 'Dana = funds; memperoleh pendanaan = obtain funding; kekurangan pendanaan = lack of funding.' },
  { id: 'id-focus-menewaskan', form: 'menewaskan', meaning: 'to kill; cause deaths', pos: 'verb', register: 'formal', kind: 'derived', root: 'tewas', section: 'reading', source: 'public-health headline, Nov 30', example: 'Wabah itu menewaskan banyak orang.', note: 'Deaths, not infections: terinfeksi = infected; menewaskan = cause people to die. Keep the count attached to the correct outcome.' },
  { id: 'id-focus-kepercayaan', form: 'kepercayaan', meaning: 'trust; confidence; belief', pos: 'noun', register: 'neutral', kind: 'derived', root: 'percaya', section: 'reading', source: 'public-health news, Nov 30', example: 'Kepercayaan masyarakat sangat penting.', note: 'Kepercayaan masyarakat = public trust. Kurangnya kepercayaan = lack of trust.' },
  { form: 'mengendalikan', meaning: 'to control; bring under control', pos: 'verb', register: 'formal', kind: 'derived', root: 'kendali', section: 'reading', source: 'public-health news, Nov 30', note: 'Mengendalikan wabah = bring an outbreak under control; membatasi penyebaran = limit the spread.' },
  { id: 'id-focus-memperingatkan', form: 'memperingatkan', meaning: 'to warn; caution', pos: 'verb', register: 'formal', kind: 'derived', root: 'ingat', section: 'reading', source: 'holiday travel news, Nov 30', example: 'Petugas memperingatkan penumpang tentang cuaca buruk.', note: 'A warning describes a risk; dapat mengalami keterlambatan = may experience delays, not a confirmed delay for everyone.' },
  { id: 'id-focus-melampaui', form: 'melampaui', meaning: 'to exceed; surpass; go beyond', pos: 'verb', register: 'formal', kind: 'derived', root: 'lampau', section: 'reading', source: 'airport passenger forecast, Nov 30', example: 'Jumlah penumpang diperkirakan melampaui rekor sebelumnya.', note: 'Diperkirakan melampaui = is expected to surpass; distinguish a forecast from an established result.' },
  { form: 'menyarankan', meaning: 'to suggest; recommend', pos: 'verb', register: 'neutral', kind: 'derived', root: 'saran', section: 'reading', source: 'travel/licensing news, Nov 30 and Dec 1', note: 'Menyarankan agar/supaya ... = recommend that ...; a recommendation does not itself impose a requirement.' },
  { id: 'id-focus-tanpa-batas', form: 'tanpa batas', meaning: 'unlimited; without limit', pos: 'adverbial phrase', register: 'neutral', kind: 'root', section: 'reading', source: 'commuter ticket news, Nov 28', example: 'Tiket ini berlaku untuk perjalanan tanpa batas.', note: 'Tanpa batas = unlimited; berlaku = valid/in effect. A fixed-price unlimited ticket is not free travel.' },
  { id: 'id-focus-tanpa-memandang', form: 'tanpa memandang', meaning: 'regardless of; without regard to', pos: 'prepositional phrase', register: 'formal', kind: 'derived', root: 'pandang', section: 'reading', source: 'driver-license news, Dec 1', example: 'Aturan itu berlaku tanpa memandang usia.', note: 'Regardless of age in this example; the following noun names the factor that does not change eligibility.' },
  { id: 'id-focus-miliar', form: 'miliar', meaning: 'billion (1,000,000,000)', pos: 'number', register: 'neutral', kind: 'root', section: 'reading', source: 'finance-news number confusion, Dec 1', example: 'Satu miliar sama dengan seribu juta.', note: 'Juta = million; miliar = billion. Seratus juta = 100 million; seratus miliar = 100 billion.' },
  { id: 'id-focus-modal-awal', form: 'modal awal', meaning: 'initial capital; startup capital', pos: 'noun phrase', register: 'formal', kind: 'root', section: 'reading', source: 'international bank news, Dec 1', example: 'Lembaga itu membutuhkan modal awal.', note: 'Modal = capital used to start/run an enterprise. Keep planned initial capital separate from funds already committed.' },

  // November 2026 review: observed retrieval/comprehension gaps, not scheduled
  // lesson targets. Keep the most recent everyday contrasts together.
  { id: 'id-focus-menyiapkan', form: 'menyiapkan', meaning: 'to prepare; get something ready', pos: 'verb', register: 'neutral', kind: 'derived', root: 'siap', section: 'everyday', source: 'everyday lessons, Nov 14–23', example: 'Saya menyiapkan makan malam sebelum tamu datang.', note: 'Casual Jakarta: nyiapin. Menyiapkan sesuatu = prepare something; siap = ready. Saya siap = I am ready.' },
  { id: 'id-focus-cari-tahu', form: 'cari tahu', meaning: 'to find out; seek information', pos: 'verb phrase', register: 'neutral', kind: 'root', section: 'everyday', source: 'cold vocabulary retrieval, Nov 15–23', example: 'Saya mau cari tahu siapa yang ada di foto ini.', note: 'Active effort to find information. Baru tahu = just found out; baru sadar = just realized. Formal: mencari tahu.' },
  { form: 'mengubah', meaning: 'to change something', pos: 'verb', register: 'neutral', kind: 'derived', root: 'ubah', section: 'everyday', source: 'everyday lessons, Nov 14–23', note: 'Saya mengubah rencana = I change the plan; rencana diubah = the plan is changed. Standard form: mengubah. Casual: ganti/ngubah. Contrast berubah, where the subject itself changes.' },
  { form: 'berubah', meaning: 'to change; become different', pos: 'verb', register: 'neutral', kind: 'derived', root: 'ubah', section: 'everyday', source: 'verb-choice confusion, Nov 23', note: 'Rencananya berubah = the plan changes. Saya mengubah rencana = I change the plan. Berubah does not take the thing changed as a direct object.' },
  { id: 'id-focus-menunda', form: 'menunda', meaning: 'to postpone; put off', pos: 'verb', register: 'neutral', kind: 'derived', root: 'tunda', section: 'everyday', source: 'cold vocabulary retrieval, Nov 19', example: 'Kami menunda perjalanan sampai besok.', note: 'Move an activity to a later time; membatalkan = cancel it. Casual: nunda.' },
  { form: 'memutuskan', meaning: 'to decide', pos: 'verb', register: 'neutral', kind: 'derived', root: 'putus', section: 'everyday', source: 'sentence writing, Nov 19–23', note: 'Kami memutuskan untuk berangkat besok = we decided to leave tomorrow. Kami is the decision-maker; diputuskan = was decided. Membatalkan means cancel, not decide.' },
  { id: 'id-focus-membatalkan', form: 'membatalkan', meaning: 'to cancel something', pos: 'verb', register: 'neutral', kind: 'derived', root: 'batal', section: 'everyday', source: 'plan-change contrasts, Nov 19', example: 'Kami membatalkan perjalanan karena badai.', note: 'The activity will not happen as planned. Menunda = postpone; mengubah = change. Perjalanan dibatalkan = the trip was canceled. Casual: batalin.' },
  { id: 'id-focus-membalas', form: 'membalas', meaning: 'to reply to; respond to', pos: 'verb', register: 'neutral', kind: 'derived', root: 'balas', section: 'everyday', source: 'sentence writing, Nov 19', example: 'Saya belum membalas pesanmu.', note: 'Membalas pesan = reply to a message; mengirim pesan = send a message. Casual: bales (pesan).' },
  { id: 'id-focus-mengira', form: 'mengira', meaning: 'to think; suppose; expect', pos: 'verb', register: 'neutral', kind: 'derived', root: 'kira', section: 'everyday', source: 'comparative sentence writing, Nov 14–23', example: 'Tempat ini lebih kecil daripada yang saya kira.', note: 'Lebih ... daripada yang saya/kami kira = more ... than I/we thought. Casual: daripada yang aku kira.' },
  { id: 'id-focus-lebih-awal', form: 'lebih awal', meaning: 'earlier; ahead of time', pos: 'adverbial phrase', register: 'neutral', kind: 'root', section: 'everyday', source: 'reading and sentence writing, Nov 14–15', example: 'Kita perlu berangkat lebih awal supaya tiba tepat waktu.', note: 'Berangkat lebih awal = leave earlier; tepat waktu = on time.' },
  { id: 'id-focus-siap', form: 'siap', meaning: 'ready; prepared', pos: 'adjective', register: 'neutral', kind: 'root', section: 'everyday', source: 'sentence writing, Nov 23', example: 'Saya sudah siap, tetapi belum punya waktu luang.', note: 'Siap = ready; bebas / punya waktu luang = free / have free time. Menyiapkan makanan = prepare food. Sebelum berangkat = before leaving; belum siap = not ready yet.' },

  // News action verbs and procedural/connector meanings missed on Nov 23.
  { form: 'menolak', meaning: 'to reject; refuse', pos: 'verb', register: 'neutral', kind: 'derived', root: 'tolak', section: 'reading', source: 'news reading, Nov 23', note: 'Panitia menolak usulan itu = the committee rejected that proposal; usulan itu ditolak = that proposal was rejected. Identify who rejects what.' },
  { id: 'id-focus-menentang', form: 'menentang', meaning: 'to oppose; be against', pos: 'verb', register: 'neutral', kind: 'derived', root: 'tentang', section: 'reading', source: 'news reading, Nov 23', example: 'Beberapa anggota menentang persyaratan baru.', note: 'Menentang persyaratan = oppose requirements. Menolak rancangan = reject a draft; opposition alone does not establish the final outcome.' },
  { id: 'id-focus-mengalahkan', form: 'mengalahkan', meaning: 'to defeat; beat an opponent', pos: 'verb', register: 'neutral', kind: 'derived', root: 'kalah', section: 'reading', source: 'news reading, Nov 23', example: 'Tim A mengalahkan tim B.', note: 'A mengalahkan B = A defeats B; B kalah = B loses; A menang = A wins. The subject of mengalahkan is the winner.' },
  { id: 'id-focus-menguasai', form: 'menguasai', meaning: 'to control; have command of; master', pos: 'verb', register: 'neutral', kind: 'derived', root: 'kuasa', section: 'reading', source: 'news reading, Nov 23', example: 'Partai itu menguasai mayoritas kursi di parlemen.', note: 'In election reporting: control seats or a legislative chamber. Menguasai bahasa = master a language.' },
  { form: 'mengusulkan', meaning: 'to propose; suggest', pos: 'verb', register: 'formal', kind: 'derived', root: 'usul', section: 'reading', source: 'news reading, Nov 23', note: 'Pemimpin mengusulkan aturan baru = the leader proposes a new rule. Usulan = proposal; diusulkan = proposed. A proposal is not necessarily approved or in force.' },
  { form: 'meninjau', meaning: 'to review; inspect', pos: 'verb', register: 'neutral', kind: 'derived', root: 'tinjau', section: 'reading', source: 'news reading, Nov 13 and 23', note: 'Meninjau kebijakan = review a policy; kebijakan sedang ditinjau = the policy is being reviewed. Review does not itself mean change or approval.' },
  { id: 'id-focus-disetujui', form: 'disetujui', meaning: 'approved; agreed to', pos: 'verb', register: 'neutral', kind: 'derived', root: 'setuju', section: 'reading', source: 'news reading, Nov 23', example: 'Usulan itu belum disetujui oleh panitia.', note: 'Passive: the proposal receives approval. Panitia menyetujui usulan = the committee approves the proposal. Belum disetujui = not yet approved; approval, becoming law, and taking effect are distinct stages.' },
  { id: 'id-focus-berlangsung', form: 'berlangsung', meaning: 'to take place; continue; last', pos: 'verb', register: 'neutral', kind: 'derived', root: 'langsung', section: 'reading', source: 'news reading, Nov 23', example: 'Perundingan berlangsung dua hari lebih lama daripada rencana semula.', note: 'The negotiations lasted two days longer than planned. This describes duration; mulai dua hari terlambat would mean started two days late.' },
  { form: 'sementara itu', meaning: 'meanwhile', pos: 'discourse connector', register: 'formal', kind: 'root', section: 'reading', source: 'news reading, Nov 23', note: 'Introduces a parallel event or situation: meanwhile. Untuk sementara (waktu) = temporarily; sementara can also mean while.' },
  { id: 'id-focus-meskipun-demikian', form: 'meskipun demikian', meaning: 'nevertheless; even so', pos: 'discourse connector', register: 'formal', kind: 'root', section: 'reading', source: 'news reading, Nov 23', example: 'Usulan sudah diajukan. Meskipun demikian, usulan itu belum disetujui.', note: 'Signals concession or contrast. Meskipun = although; demikian = so. It does not express hope.' },
  { form: 'kesepakatan', meaning: 'agreement', pos: 'noun', register: 'neutral', kind: 'derived', root: 'sepakat', section: 'reading', source: 'news reading, Nov 23', note: 'Mencapai kesepakatan = reach an agreement; gagal mencapai kesepakatan = fail to reach an agreement. Sepakat untuk berangkat = agree to leave, without implying anyone has left yet.' },

  { form: 'ledakan', meaning: 'explosion; blast', pos: 'noun', register: 'neutral', kind: 'derived', root: 'ledak', section: 'reading', source: 'news reading', note: 'Formal/news: ledakan terdengar = an explosion was heard.' },
  { form: 'ibu kota', meaning: 'capital city', pos: 'noun phrase', register: 'neutral', kind: 'root', section: 'reading', source: 'news reading', note: 'Treat as one lexical unit; not “mother city”.' },
  { form: 'awal', meaning: 'beginning; start; early', pos: 'noun / adjective', register: 'neutral', kind: 'root', section: 'reading', source: 'news reading' },
  { form: 'sumber', meaning: 'source', pos: 'noun', register: 'neutral', kind: 'root', section: 'reading', source: 'news reading' },
  { form: 'penyebab', meaning: 'cause; cause of something', pos: 'noun', register: 'neutral', kind: 'derived', root: 'sebab', section: 'reading', source: 'news reading' },
  { form: 'dipastikan', meaning: 'confirmed; established with certainty', pos: 'verb', register: 'formal', kind: 'derived', root: 'pasti', section: 'reading', source: 'news reading', note: 'Passive di- form of memastikan.' },
  { form: 'berdasarkan', meaning: 'based on; on the basis of', pos: 'preposition / verb', register: 'formal', kind: 'derived', root: 'dasar', section: 'reading', source: 'news reading' },
  { form: 'saksi', meaning: 'witness', pos: 'noun', register: 'neutral', kind: 'root', section: 'reading', source: 'news reading' },
  { form: 'terdengar', meaning: 'to be heard; sound', pos: 'verb', register: 'neutral', kind: 'derived', root: 'dengar', section: 'reading', source: 'news reading' },
  { form: 'keahlian', meaning: 'expertise; skill', pos: 'noun', register: 'formal', kind: 'derived', root: 'ahli', section: 'reading', source: 'news reading' },
  { form: 'bidang', meaning: 'field; area; domain', pos: 'noun', register: 'neutral', kind: 'root', section: 'reading', source: 'news reading' },
  { form: 'menyatakan', meaning: 'to state; declare', pos: 'verb', register: 'formal', kind: 'derived', root: 'nyata', section: 'reading', source: 'news reading' },
  { form: 'lembaga', meaning: 'institution; agency; body', pos: 'noun', register: 'formal', kind: 'root', section: 'reading', source: 'news reading' },
  { form: 'terkait', meaning: 'related; connected; concerning', pos: 'adjective / verb', register: 'formal', kind: 'derived', root: 'kait', section: 'reading', source: 'news reading' },
  { form: 'sedangkan', meaning: 'whereas; while; meanwhile', pos: 'conjunction', register: 'neutral', kind: 'derived', root: 'sedang', section: 'reading', source: 'news reading' },
  { form: 'perselisihan', meaning: 'dispute; disagreement', pos: 'noun', register: 'formal', kind: 'derived', root: 'selisih', section: 'reading', source: 'news reading' },
  { form: 'secara', meaning: 'in a ... way; -ly; in terms of', pos: 'adverb', register: 'formal', kind: 'derived', root: 'cara', section: 'reading', source: 'news reading', note: 'High-frequency formal pattern: secara resmi = officially; secara umum = generally.' },
  { form: 'kawasan', meaning: 'area; region', pos: 'noun', register: 'formal', kind: 'root', canonicalId: 'id-t08-voc-01', section: 'reading', source: 'news reading' },
  { form: 'tingkat', meaning: 'level; rate; degree', pos: 'noun', register: 'formal', kind: 'root', section: 'reading', source: 'news reading', note: 'Common in news: tingkat pengangguran = unemployment rate.' },
  { form: 'sejumlah', meaning: 'a number of; several', pos: 'quantifier', register: 'formal', kind: 'derived', root: 'jumlah', section: 'reading', source: 'news reading', note: 'Sejumlah pejabat = several officials / a number of officials.' },
  { form: 'mengalami', meaning: 'to experience; undergo', pos: 'verb', register: 'formal', kind: 'derived', section: 'reading', source: 'news reading' },
  { form: 'memengaruhi', meaning: 'to affect; influence', pos: 'verb', register: 'formal', kind: 'derived', root: 'pengaruh', section: 'reading', source: 'news reading' },

  { form: 'kegiatan', meaning: 'activity; activities', pos: 'noun', register: 'neutral', kind: 'derived', root: 'giat', section: 'everyday', source: 'lesson / listening' },
  { form: 'menikmati', meaning: 'to enjoy', pos: 'verb', register: 'neutral', kind: 'derived', root: 'nikmat', section: 'everyday', source: 'lesson / listening', note: 'Nikmati! = Enjoy it! / Enjoy!' },
  { form: 'sadar', meaning: 'aware; to realize', pos: 'adjective / verb', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'sempat', meaning: 'to have/get the chance or time to', pos: 'auxiliary verb', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'tadinya', meaning: 'originally; at first; previously', pos: 'adverb', register: 'neutral', kind: 'derived', root: 'tadi', section: 'everyday', source: 'production lesson' },
  { form: 'trotoar', meaning: 'sidewalk; pavement', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'speaking lesson' },
  { form: 'halte', meaning: 'bus stop; transit stop', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'peron', meaning: 'platform (station)', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'rapat', meaning: 'meeting', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'ternyata', meaning: 'it turns out; actually (contrary to expectation)', pos: 'discourse marker', register: 'neutral', kind: 'derived', root: 'nyata', section: 'everyday', source: 'production lesson' },
  { form: 'akhirnya', meaning: 'finally; eventually', pos: 'adverb', register: 'neutral', kind: 'derived', root: 'akhir', section: 'everyday', source: 'production lesson' },
  { form: 'supaya', meaning: 'so that; in order that', pos: 'conjunction', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'agar', meaning: 'so that; in order to', pos: 'conjunction', register: 'formal', kind: 'root', canonicalId: 'id-u03-voc-agar', section: 'everyday', source: 'production lesson', note: 'Purpose connector; contrast sehingga, which normally introduces a result/consequence.' },
  { form: 'sambil', meaning: 'while; while doing something else at the same time', pos: 'conjunction / adverb', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson', note: 'Simultaneous actions; do not confuse with sampai = until.' },
  { form: 'sampai', meaning: 'until; up to; arrive/reach', pos: 'preposition / verb', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson', note: 'For a time endpoint: sampai jam sembilan = until nine.' },
  { form: 'sehingga', meaning: 'so; with the result that', pos: 'conjunction', register: 'formal', kind: 'root', section: 'everyday', source: 'production lesson', note: 'Result/consequence connector; contrast agar/supaya = purpose.' },
  { form: 'walaupun', meaning: 'although; even though', pos: 'conjunction', register: 'neutral', kind: 'derived', root: 'walau', canonicalId: 'id-t04-v23', section: 'everyday', source: 'production lesson', note: 'Concessive connector: walaupun X, (tetap) Y.' },
  { form: 'perubahan', meaning: 'change; alteration', pos: 'noun', register: 'neutral', kind: 'derived', root: 'ubah', canonicalId: 'id-u03-voc-perubahan', section: 'everyday', source: 'production lesson' },
  { form: 'longgar', meaning: 'loose; relaxed; not tight', pos: 'adjective', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'jadinya', meaning: 'so; as a result; what it became', pos: 'discourse marker', register: 'informal', kind: 'derived', root: 'jadi', section: 'everyday', source: 'production lesson' }
];

// Retired focus words that do not live in any normal lesson go here so they
// remain reviewable. Rotation is a deliberate maintenance
// action, not an automatic “mastery = delete” rule.
// Lega and paling lambat were independently retrieved across repeated lessons.
// December 1: ongkos, bahan, and hampir rotate here with unchanged definitions.
// Jadwal and pengeluaran remain in their normal lessons.
// Unchanged definitions preserve the original id-focus-* identities.
export const COMPLETED_STRUGGLE_WORDS = [
  { form: 'ongkos', meaning: 'fare; cost; expense', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'bahan', meaning: 'material; ingredient', pos: 'noun', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' },
  { form: 'hampir', meaning: 'almost; nearly', pos: 'adverb', register: 'neutral', kind: 'root', section: 'everyday', source: 'lesson / reading', note: 'Hampir jam sembilan = almost/nearly nine, not exactly nine.' },
  { form: 'lega', meaning: 'relieved; at ease; spacious', pos: 'adjective', register: 'neutral', kind: 'root', section: 'everyday', source: 'speaking / listening lesson' },
  { form: 'paling lambat', meaning: 'at the latest; no later than', pos: 'adverbial phrase', register: 'neutral', kind: 'root', section: 'everyday', source: 'production lesson' }
];

// Frequency proxy: first 10,000 entries of ardwort/freq-dist-id data/kompas.1gram,
// blob cf42addb772be589b7ad131bacfda555da2abb16. Phrases use the least
// frequent component. 10001 means outside this excerpt, not an exact rank.
const FOCUS_FREQUENCY_RANKS = {
  "anggota": 116,
  "mengajukan": 1162,
  "pemakaian": 3613,
  "kebutuhan": 507,
  "menurut": 63,
  "wajib": 1450,
  "bukti": 583,
  "pendaftaran": 2241,
  "pinjaman": 2346,
  "keamanan": 518,
  "surat izin mengemudi": 4068,
  "berlaku": 1333,
  "peminjaman": 10001,
  "pemberitahuan": 5090,
  "memenuhi": 654,
  "meminjamkan": 10001,
  "membungkus": 10001,
  "mengembalikan": 2356,
  "menerima": 348,
  "mengetuk": 10001,
  "mengukur": 5427,
  "membereskan": 10001,
  "membantu": 378,
  "sebelum": 211,
  "waktu luang": 10001,
  "hadiah": 1773,
  "periksa": 6053,
  "mengganti": 2899,
  "masuk akal": 4817,
  "panitia": 1099,
  "mengatur": 1562,
  "memutar": 5818,
  "permohonan": 2129,
  "perpanjangan": 3782,
  "pengembalian": 5541,
  "sebagian besar": 373,
  "memperoleh": 1410,
  "persetujuan": 3029,
  "memenuhi persyaratan": 3057,
  "menyediakan": 1120,
  "pendanaan": 4538,
  "menewaskan": 2007,
  "kepercayaan": 1689,
  "mengendalikan": 3595,
  "memperingatkan": 5336,
  "melampaui": 4461,
  "menyarankan": 2494,
  "tanpa batas": 1643,
  "tanpa memandang": 4086,
  "miliar": 215,
  "modal awal": 1285,
  "menyiapkan": 1155,
  "cari tahu": 3361,
  "mengubah": 1373,
  "berubah": 1193,
  "menunda": 3770,
  "memutuskan": 839,
  "membatalkan": 3603,
  "membalas": 3721,
  "mengira": 5777,
  "lebih awal": 303,
  "siap": 470,
  "menolak": 642,
  "menentang": 3884,
  "mengalahkan": 1095,
  "menguasai": 1548,
  "mengusulkan": 2945,
  "meninjau": 3698,
  "disetujui": 3798,
  "berlangsung": 313,
  "sementara itu": 79,
  "meskipun demikian": 585,
  "kesepakatan": 1284,
  "ledakan": 1762,
  "ibu kota": 296,
  "awal": 303,
  "sumber": 524,
  "penyebab": 1179,
  "dipastikan": 1647,
  "berdasarkan": 364,
  "saksi": 542,
  "terdengar": 2829,
  "keahlian": 4330,
  "bidang": 368,
  "menyatakan": 282,
  "lembaga": 451,
  "terkait": 157,
  "sedangkan": 360,
  "perselisihan": 6983,
  "secara": 83,
  "kawasan": 206,
  "tingkat": 430,
  "sejumlah": 114,
  "mengalami": 236,
  "memengaruhi": 2865,
  "kegiatan": 324,
  "menikmati": 949,
  "sadar": 2155,
  "sempat": 234,
  "tadinya": 5607,
  "trotoar": 5630,
  "halte": 4773,
  "peron": 10001,
  "rapat": 503,
  "ternyata": 442,
  "akhirnya": 277,
  "supaya": 1241,
  "agar": 109,
  "sambil": 823,
  "sampai": 108,
  "sehingga": 126,
  "walaupun": 1660,
  "perubahan": 662,
  "longgar": 10001,
  "jadinya": 7925
};

// The corpus is news prose. Keep useful everyday recall gaps from being pushed
// out by news-only frequency (e.g. lend, wrap, tidy, and free time).
const EVERYDAY_PRIORITY = new Set(["meminjamkan","membungkus","mengembalikan","menerima","mengetuk","mengukur","membereskan","membantu","sebelum","waktu luang","hadiah","periksa","mengganti","masuk akal","panitia","mengatur","memutar","pemakaian","kebutuhan","menurut","menyiapkan","cari tahu","mengubah","berubah","menunda","memutuskan","membatalkan","membalas","mengira","lebih awal","siap","sadar","sempat","tadinya","ternyata","supaya","sambil","sampai","longgar"]);

export function strugglePriority(definition) {
  const frequency = FOCUS_FREQUENCY_RANKS[definition.form] || 10001;
  return EVERYDAY_PRIORITY.has(definition.form) ? Math.min(frequency, 1000) : frequency;
}

export function rankStruggleWords(definitions) {
  return definitions.map((definition, index) => ({ definition, index }))
    .sort((a, b) => strugglePriority(a.definition) - strugglePriority(b.definition) || a.index - b.index)
    .map(item => item.definition);
}

function allLessonCards(units) {
  return (units || []).flatMap(unit => Array.isArray(unit.vocabulary) ? unit.vocabulary : []);
}

function indexLessonCards(units) {
  const byId = new Map();
  const byForm = new Map();
  for (const card of allLessonCards(units)) {
    if (!card || !card.id) continue;
    byId.set(card.id, card);
    const key = normalizeForm(card.form);
    if (!key) continue;
    if (!byForm.has(key)) byForm.set(key, []);
    byForm.get(key).push(card);
  }
  return { byId, byForm };
}

function fallbackCard(definition) {
  return {
    id: definition.id || `id-focus-${slug(definition.form)}`,
    unitId: 'id-personal-focus',
    form: definition.form,
    meaning: definition.meaning,
    pos: definition.pos || 'word',
    register: definition.register || 'neutral',
    kind: definition.kind || 'root',
    section: definition.section || 'everyday',
    ...(definition.root ? { root: definition.root } : {}),
    ...(definition.example ? { example: definition.example } : {}),
    ...(definition.note ? { note: definition.note } : {})
  };
}

function resolveDefinition(definition, index) {
  let canonical = null;
  if (definition.canonicalId) canonical = index.byId.get(definition.canonicalId) || null;
  if (!canonical) {
    const matches = index.byForm.get(normalizeForm(definition.form)) || [];
    if (matches.length === 1) canonical = matches[0];
    else if (matches.length > 1) {
      canonical = definition.preferredUnitId
        ? matches.find(card => card.unitId === definition.preferredUnitId) || matches[0]
        : matches[0];
    }
  }
  const card = canonical || fallbackCard(definition);
  return {
    ...card,
    focusSource: definition.source || '',
    focusNote: definition.note || card.note || '',
    focusCanonical: Boolean(canonical)
  };
}

export function resolveCustomVocabulary(units, deck = 'active', options = {}) {
  const definitions = deck === 'completed' ? COMPLETED_STRUGGLE_WORDS : ACTIVE_STRUGGLE_WORDS;
  const index = indexLessonCards(units);
  // Rank and limit before direction expansion or due/retention filtering.
  // Turning Top 100 off reveals every unresolved word on its original ID.
  const ranked = deck === 'completed' ? definitions : rankStruggleWords(definitions);
  const selected = deck === 'completed' || options.limit === false ? ranked : ranked.slice(0, MAX_ACTIVE_STRUGGLE_WORDS);
  return selected.map(definition => resolveDefinition(definition, index));
}

export function customVocabularyCounts(units, options = {}) {
  return {
    active: resolveCustomVocabulary(units, 'active', options).length,
    allActive: ACTIVE_STRUGGLE_WORDS.length,
    completed: resolveCustomVocabulary(units, 'completed').length
  };
}

// Topic membership is a view of canonical cards, never a new review identity.
export function buildFocusUnits(units, options = {}) {
  return ['active', 'completed'].map(deck => ({
    id: FOCUS_TOPIC_IDS[deck],
    title: deck === 'active' ? 'Struggling words' : 'Completed words',
    description: deck === 'active'
      ? 'Words from your lessons that need extra attention. Top 100 prioritizes common-use vocabulary.'
      : 'Retired personal vocabulary kept for optional review.',
    focusDeck: deck,
    vocabulary: resolveCustomVocabulary(units, deck, options),
    morphology: [], grammar: [], readings: []
  }));
}
