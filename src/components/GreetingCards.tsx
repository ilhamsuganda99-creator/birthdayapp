import { useState } from 'react';
import { ChevronDown, ChevronUp, Heart } from 'lucide-react';

interface GreetingCardsProps {
  onComplete: () => void;
}

export default function GreetingCards({ onComplete }: GreetingCardsProps) {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  const cards = [
    {
      title: 'MAAF',
      icon: '😔',
      preview: 'Sayangku Mariatul Kiptiyah, Maya, di hari ulang tahun yang ke-26 ini...',
      content: `Sayangku Mariatul Kiptiyah,

Maya, di hari ulang tahun yang ke-26 ini, Mamas gak mau mulai dengan ucapan manis dulu. Mamas mau mulai dari kejujuran: maaf. Kata yang udah sering Mamas ucapin, tapi kali ini beda. Karena sekarang Mamas ngomong dari hati yang sadar betapa besar kesalahan yang udah dilakukan.

Mamas tahu, Mamas pernah menghancurkan sesuatu yang paling berharga di antara kita: kepercayaan. Dan parahnya, itu bukan hal kecil yang bisa maya lupakan begitu aja. Waktu itu, Mamas bodoh. Terlalu sombong, terlalu yakin kalau maya akan tetap di sini apa pun yang terjadi. Mamas salah besar.

Sejak pengkhianatan itu, Mamas baru ngerti, kehilangan maya bukan cuma kehilangan seseorang yang dicintai, tapi kehilangan arah hidup sendiri. Semua hal yang dulu terasa biasa tiba-tiba jadi hampa. Chat maya, tawa maya, bahkan diam maya — semua jadi hal yang Mamas rindukan tiap malam.

Mamas nyesel, Maya. Bukan nyesel karena ketahuan, tapi nyesel karena sadar maya gak pantas disakitin sekecil apa pun. maya selalu tulus, maya selalu sabar, dan Mamas malah balas dengan kebodohan. Dari lubuk hati terdalam, Mamas benar-benar minta maaf.

Mamas tahu mamas tidak sempurna, tapi mamas selalu berusaha menjadi yang terbaik untuk maya. Mamas janji setiap hari mamas belajar untuk menjadi lebih baik lagi.`,
      color: 'from-red-500 to-pink-500',
    },
    {
      title: 'TERIMA KASIH',
      icon: '🙏',
      preview: 'Terima kasih, sayang. maya tetap di sini...',
      content: `Terima kasih, sayang.

Maya tetap di sini, bahkan setelah Mamas sempat bikin dunia maya berantakan. Maya masih mau dengerin, masih mau memberi ruang kecil buat Mamas membuktikan diri. Dan itu hal yang paling besar buat Mamas.

Maya mungkin gak sadar, tapi maya adalah alasan kenapa Mamas masih mau berubah. Setiap kali Mamas lihat maya, Mamas sadar bahwa ada seseorang yang layak diperjuangkan bukan dengan kata, tapi dengan sikap.

Terima kasih karena maya masih panggil "Mamas," meski mungkin nadanya udah beda. Terima kasih karena maya masih nyimpen sedikit rasa peduli.

Maya itu baik, Sayang. Kadang terlalu baik sampai bikin Mamas takut. Tapi justru itu yang bikin Mamas mau berubah bukan buat menebus masa lalu, tapi buat memastikan gak ada lagi air mata maya yang jatuh sia-sia.`,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'HARAPAN',
      icon: '✨',
      preview: 'Di usia 26 tahun ini, Mamas pengen maya tahu satu hal...',
      content: `Di usia 26 tahun ini, Mamas pengen maya tahu satu hal: maya luar biasa. Maya udah tumbuh sejauh ini, melewati banyak hal yang gak semua orang sanggup jalanin. Maya kuat, maya lembut, maya punya cahaya yang kadang bahkan maya sendiri gak sadar.

Harapan Mamas buat maya sederhana tapi dalam: semoga setiap langkah yang maya ambil ke depan disertai ketenangan. Semoga maya gak lagi ngerasa kecil di hadapan siapa pun. Semoga dunia lebih lembut ke maya, dan maya selalu punya alasan buat tersenyum setiap hari.

Dan buat hubungan ini... Mamas gak akan janji manis. Janji itu gampang diucap, tapi berat dijaga. Yang Mamas bisa kasih cuma bukti lewat sikap, waktu, dan kejujuran.

Selamat ulang tahun yang ke-26, Sayang. Semoga tahun ini jadi awal dari hal-hal baik buat maya. Semoga maya bahagia, sehat, dan selalu dikelilingi cinta yang sebenar-benarnya.

Dari Mamas, yang nyesel tanpa henti, tapi bertekad buat berubah sepenuhnya.`,
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const toggleCard = (index: number) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 30 }).map((_, i) => (
          <Heart
            key={i}
            className="absolute text-white animate-float-slow"
            size={20}
            fill="currentColor"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-12 animate-fade-in">
          Pesan Khusus untuk Maya 💌
        </h1>

        <div className="space-y-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-102"
            >
              <button
                onClick={() => toggleCard(index)}
                className={`w-full p-6 bg-gradient-to-r ${card.color} text-white flex items-center justify-between hover:opacity-90 transition-opacity`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{card.icon}</span>
                  <h2 className="text-2xl font-bold">{card.title}</h2>
                </div>
                {expandedCard === index ? (
                  <ChevronUp size={28} />
                ) : (
                  <ChevronDown size={28} />
                )}
              </button>

              <div
                className={`transition-all duration-500 ease-in-out ${
                  expandedCard === index
                    ? 'max-h-[2000px] opacity-100'
                    : 'max-h-24 opacity-100'
                }`}
              >
                <div className="p-6">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                    {expandedCard === index ? card.content : card.preview}
                  </p>
                  {expandedCard !== index && (
                    <p className="text-blue-600 font-semibold mt-2">
                      Klik untuk baca selengkapnya...
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={onComplete}
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-xl font-semibold hover:bg-blue-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Lihat Kenangan Kita 📸
          </button>
        </div>
      </div>
    </div>
  );
}
