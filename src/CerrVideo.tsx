import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  Audio,
  Img,
  staticFile,
} from 'remotion';

// Tüm sahnelerin metin ve dönem bilgileri
const scenes = [
  {
    id: 1,
    era: 'GEÇMİŞİN İZİNDE: OSMANLI DÖNEMİ',
    narrator:
      "Yüzyıllar evvel bu topraklarda ilim, saray duvarları arasında saklı kalmazdı; hakikati arayanlar, mazlumun elini tutmak için yollara düşerdi. Adı 'Cerr' idi bu kutlu yürüyüşün...",
    dialogue: 'Yaşlı Köylü: "Safalar getirdiniz evlatlar, nefesiniz köye huzur getirdi!"',
    bgColor: '#2c1e16',
  },
  {
    id: 2,
    era: 'GEÇMİŞİN İZİNDE: OSMANLI DÖNEMİ',
    narrator:
      'Bir tas çorbayı paylaşmak, bir çocuğun gözündeki ışığı yakmak ve cehaletin karanlığını merhametle aydınlatmak için...',
    dialogue: 'Medrese Talebesi: "Gelin çocuklar, bugün sadece harfleri değil, birbirimizi anlamayı da okuyacağız."',
    bgColor: '#252116',
  },
  {
    id: 3,
    era: 'GEÇMİŞİN İZİNDE: OSMANLI DÖNEMİ',
    narrator:
      'Çünkü bilgelik yalnız bilmek değil, bildiğini hayatla, emeğiyle ve kardeşlikle yoğurmaktı.',
    dialogue: 'Köylü Kadın: "Allah razı olsun sizden, sırtımızdaki yük hafifledi, gönlümüz şenlendi."',
    bgColor: '#302315',
  },
  {
    id: 4,
    era: 'ZAMANIN GEÇİŞİ',
    narrator:
      'Asırlar akıp gitti, takvimler değişti... Lakin insan kalbinin o kadim çağrısı hiç susmadı. Sadece şekil değiştirdi.',
    dialogue: '',
    bgColor: '#121216',
  },
  {
    id: 5,
    era: 'GÜNÜMÜZÜN KALBİNDE: MODERN DÖNEM',
    narrator:
      "Ve günümüz... Şehrin gürültüsünde kaybolmuş bir üniversite gencinin ekranına düşen tek bir bildirim, sessiz bir çağrıyı yeniden başlattı.",
    dialogue: 'Üniversite Öğrencisi: "Cerr projesi mi?.. Görev yerim uzak bir köy... Yarın erkenden yola çıkmalıyım."',
    bgColor: '#0f172a',
  },
  {
    id: 6,
    era: 'GÜNÜMÜZÜN KALBİNDE: MODERN DÖNEM',
    narrator:
      'Metropolün hızından sıyrılıp köklerine doğru yola çıkan genç, yüzyıllık bir vefanın modern nöbetçisi olduğundan henüz habersizdi.',
    dialogue: 'Üniversite Öğrencisi: "Evet... Gerçek dünya burasıymış. Bakalım bu köy bize ne fısıldayacak?"',
    bgColor: '#162421',
  },
  {
    id: 7,
    era: 'GÜNÜMÜZÜN KALBİNDE: MODERN DÖNEM',
    narrator: 'Kimi zaman darda kalmış bir cana şifa, dilsiz bir mazluma ses oldu...',
    dialogue:
      'Öğrenci: "Korkma güzel dostum, geçecek." | Çiftçi: "Eline sağlık evladım, merhameti hatırlattın bize."',
    bgColor: '#261e1a',
  },
  {
    id: 8,
    era: 'GÜNÜMÜZÜN KALBİNDE: MODERN DÖNEM',
    narrator:
      'Kimi zaman da unutulmaya yüz tutmuş bağları yeniden kurdu; çünkü en büyük ilim, insanın insana değdiği yermiş meğer.',
    dialogue: 'Yaşlı Teyze: "Gözlerinden öperim evladım, iyi ki yollarınız düşmüş bu dağ başına."',
    bgColor: '#141926',
  },
  {
    id: 9,
    era: 'ZAMANIN ÖTESİNDE',
    narrator:
      "Osmanlı'dan bugüne uzanan Cerr ruhu; zamanın ötesinde, sevgiyle ve iyilikle atmaya devam ediyor. Çünkü ruh, asla yaşlanmaz.",
    dialogue: 'Üniversite Öğrencisi: "Asıl ben çok şey öğrendim... Bu hikaye burada bitmez."',
    bgColor: '#362116',
  },
];

// Her bir sahnenin animasyonlu bileşeni
const SceneComponent: React.FC<{ scene: (typeof scenes)[0] }> = ({ scene }) => {
  const frame = useCurrentFrame();

  // Yumuşak giriş ve çıkış animasyonları (Fade In / Fade Out)
  const opacity = interpolate(frame, [0, 20, 220, 240], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hafif sinematik yakınlaşma efekti (Ken Burns)
  const scale = interpolate(frame, [0, 240], [1, 1.06]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.bgColor,
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
        fontFamily: 'sans-serif',
        color: '#f8f9fa',
      }}
    >
      {/* Arka plan görseli eklemek istersen public klasörüne sahne1.jpg ... sahne9.jpg atıp aşağıdaki yorumu kaldırabilirsin */}
      {/* <Img src={staticFile(`sahne${scene.id}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`, opacity: 0.45 }} /> */}

      {/* Ses eklemek istersen public klasörüne sahne1.mp3 ... sahne9.mp3 atıp aşağıdaki yorumu kaldırabilirsin */}
      {/* <Audio src={staticFile(`sahne${scene.id}.mp3`)} /> */}

      {/* Dönem Başlığı */}
      <div
        style={{
          position: 'absolute',
          top: 70,
          letterSpacing: 4,
          fontSize: 28,
          fontWeight: 'bold',
          color: '#e6c280',
          textTransform: 'uppercase',
        }}
      >
        {scene.era} • SAHNE {scene.id}
      </div>

      {/* Dış Ses Metni */}
      <div
        style={{
          maxWidth: '75%',
          textAlign: 'center',
          fontSize: 44,
          lineHeight: 1.5,
          fontStyle: 'italic',
          padding: '0 40px',
          textShadow: '0px 4px 12px rgba(0,0,0,0.8)',
          transform: `scale(${scale})`,
        }}
      >
        "{scene.narrator}"
      </div>

      {/* Karakter Diyaloğu (Varsa) */}
      {scene.dialogue && (
        <div
          style={{
            position: 'absolute',
            bottom: 90,
            maxWidth: '80%',
            backgroundColor: 'rgba(0, 0, 0, 0.65)',
            padding: '20px 36px',
            borderRadius: 12,
            borderLeft: '6px solid #e6c280',
            fontSize: 32,
            textAlign: 'center',
          }}
        >
          {scene.dialogue}
        </div>
      )}
    </AbsoluteFill>
  );
};

export const CerrVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      {scenes.map((scene, index) => (
        <Sequence
          key={scene.id}
          from={index * 240}
          durationInFrames={240}
        >
          <SceneComponent scene={scene} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
