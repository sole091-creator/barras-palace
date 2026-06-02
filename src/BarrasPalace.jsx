import React, { useState } from 'react';

export default function BarrasPalaceLuxury() {
  const [search, setSearch] = useState('');
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      name: 'Espaldar Simple',
      price: '$250.000',
      images: [
        'https://i.postimg.cc/xdwFpz8X/Whats-App-Image-2026-05-27-at-02-13-54.jpg',
        'https://i.postimg.cc/k50hYbGX/Whats-App-Image-2026-05-27-at-02-13-54-(1).jpg',
        
      ],
      measures: '200 cm alto · 70 cm de ancho · 12 cm de profundidad · Diámetro barral 34 mm.',
      description:
          'Espaldar sueco moderno y resistente, ideal para movilidad, estiramiento y entrenamiento funcional.',
    },
    {
      name: 'Espaldar con techo',
      price: '$280.000',
      images: [
        'https://i.postimg.cc/sX352jNV/Whats-App-Image-2026-05-27-at-02-13-58-(1).jpg',
        'https://i.postimg.cc/Pxd1qXRn/Whats-App-Image-2026-05-27-at-02-13-56.jpg',
      ],
      measures: '200 cm de alto · 70 cm de ancho · Largo techo 50 cm · Diámetro barral 34 mm.',
      description:
        'Diseño exclusivo con estructura reforzada y acabados prémium. Perfecto para entrenamientos profesionales y espacios fitness de alto nivel.',
    
        },
      
    {
      name: 'Espaldar Sueco Doble',
      price: '$400.000',
      images: [
        'https://i.postimg.cc/15rVYhCG/Whats-App-Image-2026-05-26-at-22-13-29.jpg',
        'https://i.postimg.cc/9XtfcPGg/Whats-App-Image-2026-05-26-at-22-13-29-(3).jpg',
        'https://i.postimg.cc/50WxVjyZ/Whats-App-Image-2026-05-26-at-22-13-29-(1).jpg',
        'https://i.postimg.cc/ZKs4qw0v/Whats-App-Image-2026-05-26-at-22-13-29-(2).jpg',
      ],
      measures:
        '200 cm alto · 120 cm ancho total · Barral 60 cm de largo · Espesor 12 cm · Diámetro barral 34 mm.',
      description:
        'Diseño exclusivo con estructura reforzada y acabados prémium. Perfecto para entrenamientos profesionales y espacios fitness de alto nivel.',
    },
    {
      name: 'Espaldar 3 cuerpos',  
         price: '$660.000',  
         images: [    
           'https://i.postimg.cc/G2p9NH5V/Whats-App-Image-2026-05-27-at-02-14-01.jpg',
           
         ],  
         measures: 'Altura 200 cm · Ancho total 180 cm · Ancho de cada sección 60 cm · Diámetro barral 34 mm.',  
         
         description:      'Espaldar sueco de 3 cuerpos fabricado con estructura reforzada y terminaciones premium. Ideal para entrenamiento funcional, movilidad, estiramiento, rehabilitación y ejercicios de fuerza. Diseño moderno, resistente y profesional para gimnasios, estudios y espacios fitness de alto rendimiento.',
      },
      {
      name: 'Espaldar Para Terapia Postural Activa 2 Módulos',
      price: '$200.000',
      images: [
        'https://i.postimg.cc/8CS6ykDS/Whats-App-Image-2026-05-27-at-02-14-00-(2).jpg',
        'https://i.postimg.cc/VN8C7s1c/Whats-App-Image-2026-05-27-at-02-14-00-(3).jpg',
        'https://i.postimg.cc/25DZHjmN/Whats-App-Image-2026-05-27-at-02-14-00-(1).jpg',
        'https://i.postimg.cc/BnDFcPWn/Whats-App-Image-2026-05-27-at-02-13-59.jpg',
      ],
      measures:
        'Altura total 193 cm · Ancho total 79 cm · Altura poste 116 cm · Profundidad 11.5 cm · Espacio entre barras 16.5 cm · Diámetro barral 34 mm.',
      description:
        'Espaldar profesional ideal para terapia postural, movilidad, rehabilitación y fortalecimiento corporal.',
    },
    {
      name: 'Mini Espaldar',
      price: '$150.000',
      images: [
        'https://i.postimg.cc/d0r91SQD/Whats-App-Image-2026-05-27-at-02-51-05.jpg',
        'https://i.postimg.cc/W4g73fp0/Whats-App-Image-2026-05-27-at-02-51-06.jpg',
      ],
      measures: '120 cm alto · 50 cm de ancho · Diámetro barral 34 mm.',
      description:
        'Espaldar infantil seguro ya que cuenta con 4 ménsulas y moderno para ejercicios de movilidad y desarrollo motriz.',
    },
    {
      name: 'Barra Ballet Premium',
      price: '$270.000',
      images: [
        'https://i.postimg.cc/P5ksJ0Tx/Whats-App-Image-2026-05-27-at-02-12-29-(1).jpg',
        'https://i.postimg.cc/T2L3DMMz/Whats-App-Image-2026-05-27-at-02-12-29-(2).jpg',
        'https://i.postimg.cc/NG9jHqvQ/Whats-App-Image-2026-05-27-at-02-12-30.jpg',
      ],
      measures: 'Altura total 110 cm · Altura al primer agarre 90 cm · Largo a medida · Base reforzada · Diámetro barral 45 mm.',
      description:
        'Barra de ballet elegante y resistente, ideal para danza, estiramiento y entrenamiento funcional.',
    },
    
    {
      name: 'Barra de Danza Clasica simple fija',  
         price: '$200.000',  
         images: [    
           'https://i.postimg.cc/LXbQhCT3/Chat-GPT-Image-30-may-2026-08-19-01-p-m.png',
           'https://i.postimg.cc/Znv7N87F/Chat-GPT-Image-30-may-2026-08-20-23-p-m.png',
           'https://i.postimg.cc/8cfKvRKd/Chat-GPT-Image-30-may-2026-08-22-14-p-m.png',
           'https://i.postimg.cc/zvHthCtn/Chat-GPT-Image-30-may-2026-08-28-26-p-m.png',
           'https://i.postimg.cc/tgSGtzk4/Chat-GPT-Image-30-may-2026-08-23-32-p-m.png', 
         ],  
         measures: 'Largo de barral a medida · Diámetro barral 34 mm · Diametro soporte 35 mm · Color soportes blanco o negro.',  
         
         description:      'Barra de danza profesional diseñada para instalarse de forma fija sobre pared, brindando máxima estabilidad y seguridad durante la práctica. Fabricada con barra de madera de alta calidad y soportes metálicos reforzados, es ideal para estudios de danza, ballet, academias, gimnasios y espacios de entrenamiento.',
      },

      {
      name: 'Barra de Danza Clasica doble fija',  
         price: '$200.000',  
         images: [    
           'https://i.postimg.cc/GhQ7ymzV/Chat-GPT-Image-30-may-2026-08-32-04-p-m.png',
           'https://i.postimg.cc/RVRsHZXz/Chat-GPT-Image-30-may-2026-08-35-13-p-m.png',
           'https://i.postimg.cc/gkDSZ2N9/Chat-GPT-Image-30-may-2026-08-37-07-p-m.png',
           'https://i.postimg.cc/FsZWLHDv/Chat-GPT-Image-30-may-2026-08-38-35-p-m.png',  
         ],  
         measures: 'Largo de barral a medida · Diámetro barral 34 mm · Diametro soporte 35 mm · Color soportes blanco o negro.',  
         
         description:      'Barra de danza profesional diseñada para instalarse de forma fija sobre pared, brindando máxima estabilidad y seguridad durante la práctica. Fabricada con barra de madera de alta calidad y soportes metálicos reforzados, es ideal para estudios de danza, ballet, academias, gimnasios y espacios de entrenamiento.',
      },
    {
      name: 'Barra de Estiramiento PVC',
      price: '$150.000',
      images: [
        'https://i.postimg.cc/QdWGds2L/Whats-App-Image-2026-05-27-at-02-20-04.jpg',
        'https://i.postimg.cc/CKVtM8C4/Whats-App-Image-2026-05-26-at-22-52-44.jpg',
        
      ],
      measures: '110 cm alto total · 90 cm altura primer agarre · 120 cm ancho · Base 30 cm.',
      description:
        'Barra de danza PVC moderna, ideal para ballet, estiramiento y movilidad.',
    },
    {
      name: 'Banco Sueco',
      price: '$200.000',
      images: [
        'https://i.postimg.cc/PqjXGPCq/Whats-App-Image-2026-05-27-at-02-12-29.jpg',
        'https://i.postimg.cc/GmkRjdqG/Whats-App-Image-2026-05-27-at-02-23-29.jpg',
      ],
      measures:
        'Largo a medida · Altura 30 cm · Ancho 28 cm · Espesor madera 3.2 cm.',
      description:
        'Diseño exclusivo con estructura reforzada y terminaciones premium. Perfecto para gimnasios, estudios y espacios fitness profesionales.',
    },
    {
      name: 'Cajón de salto 6 secciones',
      price: '$ 650.000',
      images: [
        'https://i.postimg.cc/t4dvxtqQ/Chat-GPT-Image-2-jun-2026-01-54-40-a-m.png',
        'https://i.postimg.cc/Mp4sXQ7q/Whats-App-Image-2026-05-27-at-02-13-59-(1).jpg',
        'https://i.postimg.cc/8z3ys6hy/Whats-App-Image-2026-05-27-at-02-13-58.jpg',
      ],
      measures: 'Altura 110 cm · Ancho superior 30 cm · largo/profundidad 110 cm · Altura de cada sección 17 cm · parte superior acolchada y recubierta con cuerina, lo que permite que sea antideslizante.',
      description:
          'Diseño exclusivo con materiales reforzados y de buena calidad. Perfecto para entrenamientos intensivos.',
    },

    {
      name: 'Viga de Equilibrio',
      price: '$250.000',
      images: [
        'https://i.postimg.cc/ht7vWkMy/Whats-App-Image-2026-05-26-at-22-52-44.jpg',
        'https://i.postimg.cc/rpXm8fY1/Whats-App-Image-2026-05-26-at-22-52-44-jpeg2.jpg',
        'https://i.postimg.cc/JhVn1pd3/Whats-App-Image-2026-05-26-at-22-52-44-jpeg1.jpg',
      ],
      measures: ' · Largo a medida · Estructura de madara reforzada · Tapizada en cuerina · Base madera.',
      description:
        'Perfecta para entrenamiento de equilibrio, estabilidad y coordinación. Diseño resistente y profesional.',
    },
  
    
    {
      name: 'Mini Paralelas Funcionales',
      price: '$ 48.000',
      images: [
        'https://i.postimg.cc/vTfySyGQ/Whats-App-Image-2026-05-27-at-02-14-00.jpg',
        'https://i.postimg.cc/KjBbsbmz/Whats-App-Image-2026-05-27-at-02-14-01-(1).jpg',
      ],
      measures: '30 cm alto · 30 cm de largo · Diámetro barral 45 mm.',
      description:
        'Paralelas para ejercicios de fuerza, calistenia y entrenamiento muscular.',
    },
    
    
    {
      name: 'Baston Pilates',  
         price: '$25.000',  
         images: [    
           'https://i.postimg.cc/fb4wSC8g/Chat-GPT-Image-30-may-2026-08-11-07-p-m.png',
           'https://i.postimg.cc/KYXZ3f0C/Chat-GPT-Image-30-may-2026-08-13-35-p-m.png',
           'https://i.postimg.cc/8C81f4Z9/Chat-GPT-Image-30-may-2026-08-16-24-p-m.png',  
         ],  
         measures: 'Largo a medida · 2 Pistones de acero · Diámetro barral 34 mm.',  
         
         description: 'Equipamiento de calidad para movimiento y bienestar. Madera seleccionada de excelente calidad, Terminación lijada y protegida. Resistente y duradero. Uso profesional y doméstico. Fabricación artesanal.',
      },
    
    
    
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FDF7FA] text-slate-900">
      

  {/* HEADER */}
  <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-pink-100 shadow-sm">
  <div className="mx-auto max-w-7xl px-8 py-4 flex items-center justify-between">

    {/* LOGO */}
    <div className="flex items-center">
      <img
        src="/logo-barras-palace.png"
        alt="Barras Palace"
        className="h-20 object-contain"
      />
  <p className="text-xs tracking-widest text-slate-500">
    EQUIPAMIENTO PARA DANZA Y KINESIOLOGÍA
  </p>

    </div>

    {/* MENU */}
    <nav className="hidden md:flex items-center gap-12 text-lg font-semibold">
      <a href="#" className="text-pink-500 hover:text-pink-600 transition">
        Inicio
      </a>

      <a href="#productos" className="hover:text-pink-500 transition">
        Productos
      </a>

      <a href="#nosotros" className="hover:text-pink-500 transition">
        ¿Quiénes somos?
      </a>

      <a href="#contacto" className="hover:text-pink-500 transition">
        Contacto
      </a>
    </nav>

    {/* BUSCADOR */}
    <div className="relative">
      <input
        type="text"
        placeholder="Buscar productos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-[280px] rounded-full border border-pink-100 bg-pink-50 px-6 py-3 pr-12 shadow-sm outline-none focus:ring-2 focus:ring-pink-300"
      />

      <span className="absolute right-5 top-3 text-xl">
        🔍
      </span>
    </div>
<a
  href="https://wa.me/5491168856061"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 z-50"
>
  <div className="h-16 w-16 rounded-full bg-green-500 shadow-xl flex items-center justify-center text-3xl hover:scale-110 transition">
    💬
  </div>
</a>
  </div>
</header>

  {/* BENEFICIOS */}
  <section className="bg-[#FFF5F8] py-10">
    <div className="mx-auto max-w-7xl px-6 grid gap-8 md:grid-cols-3">

      <div className="flex gap-5 items-center">
        <div className="h-20 w-20 rounded-full bg-pink-200 flex items-center justify-center text-4xl">
          🏆
        </div>

        <div>
          <h3 className="font-bold text-pink-500 text-2xl">
            +10 años de experiencia
          </h3>

          <p className="text-slate-700">
            Más de una década fabricando equipamiento para kinesiología y danza clásica.
          </p>
        </div>
      </div>

      <div className="flex gap-5 items-center">
        <div className="h-20 w-20 rounded-full bg-pink-200 flex items-center justify-center text-4xl">
          🏭
        </div>

        <div>
          <h3 className="font-bold text-pink-500 text-2xl">
            Fabricación nacional
          </h3>

          <p className="text-slate-700">
            Productos fabricados en Buenos Aires con materiales de primera calidad.
          </p>
        </div>
      </div>

      <div className="flex gap-5 items-center">
        <div className="h-20 w-20 rounded-full bg-pink-200 flex items-center justify-center text-4xl">
          🚚
        </div>

        <div>
          <h3 className="font-bold text-pink-500 text-2xl">
            Envíos a todo el país
          </h3>

          <p className="text-slate-700">
            Realizamos envíos a toda Argentina.
          </p>
        </div>
      </div>

    </div>
  </section>
  

      <section id="productos" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product,index)=>(
            <div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <img src={product.images[0]} alt={product.name} className="h-52 w-full object-cover"/>
              <div className="p-2">
                <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs font-bold">
            Fabricación propia
            </span>

            <h3 className="font-bold text-lg mt-3">
            {product.name}
            </h3>
                <button onClick={() => {
  setSelectedProduct(product);
  setSelectedImage(product.images[0]);
}}
className="mt-3 w-full rounded-xl bg-pink-500 text-white py-2 text-sm font-semibold">
                  Ver detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </section><section id="nosotros" className="py-16 bg-white">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-black text-pink-500 mb-10">
      ¿Por qué elegir Barras Palace?
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

      <div>
        <div className="text-5xl">✔</div>
        <p className="font-bold mt-3">Más de 10 años de experiencia</p>
      </div>

      <div>
        <div className="text-5xl">✔</div>
        <p className="font-bold mt-3">Fabricación nacional</p>
      </div>

      <div>
        <div className="text-5xl">✔</div>
        <p className="font-bold mt-3">Materiales reforzados</p>
      </div>

      <div>
        <div className="text-5xl">✔</div>
        <p className="font-bold mt-3">Envíos a todo el país</p>
      </div>

      <div>
        <div className="text-5xl">✔</div>
        <p className="font-bold mt-3">Atención personalizada</p>
      </div>

    </div>

  </div>
</section>

      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl w-full rounded-3xl p-6 overflow-auto max-h-[90vh]">
            <button onClick={()=>setSelectedProduct(null)} className="float-right">✕</button>
            <h2 className="text-3xl font-bold">{selectedProduct.name}</h2>
            <div className="mt-6">

  <img
  src={selectedImage}
  className="max-h-[500px] w-auto max-w-full mx-auto rounded-3xl mb-4 object-contain"
/>

  <div className="flex gap-3 flex-wrap">
    {selectedProduct.images.map((img, i) => (
      <img
        key={i}
        src={img}
        onClick={() => setSelectedImage(img)}
        className="w-24 h-24 object-cover rounded-xl cursor-pointer border"
      />
    ))}
  </div>

</div>
            <p className="mt-6">{selectedProduct.description}</p>
            <p className="mt-4 font-semibold">{selectedProduct.measures}</p>
            <a
  href={`https://wa.me/5491168856061?text=Hola, me interesa ${selectedProduct.name}`}
  target="_blank"
  rel="noreferrer"
  className="block mt-6 text-center bg-green-500 text-white py-3 rounded-xl font-bold"
>
  Consultar por WhatsApp
</a>
          </div>
        </div>
      )}
      <section id="nosotros" className="bg-white py-20">
  <div className="max-w-5xl mx-auto px-6 text-center">

    <h2 className="text-5xl font-black text-pink-500 mb-8">
      ¿Quiénes somos?
    </h2>

    <p className="text-lg text-slate-700 leading-8">
      En <strong>Barras Palace</strong> nos especializamos en la fabricación
      de equipamiento para ballet, kinesiología, gimnasios, rehabilitación y
      entrenamiento funcional.
    </p>

    <p className="text-lg text-slate-700 leading-8 mt-6">
      Contamos con <strong className="font-black">más de 10 años de experiencia</strong> desarrollando productos
      resistentes, seguros y de excelente calidad, fabricados con materiales
      seleccionados y terminaciones profesionales.
    </p>

    <p className="text-lg text-slate-700 leading-8 mt-6">
      Trabajamos para estudios de danza, kinesiólogos, gimnasios,
      instituciones y clientes particulares de todo el país, ofreciendo
      productos personalizados y atención directa.
    </p>

  </div>
</section>

      <section id="contacto" className="bg-pink-500 text-white py-16">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-4xl font-black mb-6">
      Contacto
    </h2>

    <p>WhatsApp: +54 9 11 68856061</p>
    <p>Instagram: https://www.instagram.com/barras.palace/</p>
    <p>Facebook: https://www.facebook.com/Barras.Palace/</p>
  </div>
</section>
    </div>
  );
}
