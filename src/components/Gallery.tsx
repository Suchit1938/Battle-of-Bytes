import { motion } from 'motion/react';

export function Gallery() {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1759503407387-bd5c134b1386?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      caption: 'Opening Ceremony',
    },
    {
      url: 'https://images.unsplash.com/photo-1562758778-e5638b5b6607?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      caption: 'Teams in Action',
    },
    {
      url: 'https://images.unsplash.com/photo-1583916011819-e4b81836bb57?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      caption: 'Live Auction Session',
    },
    {
      url: 'https://images.unsplash.com/photo-1582192730841-2a682d7375f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      caption: 'Networking Break',
    },
    {
      url: 'https://images.unsplash.com/photo-1558301204-e3226482a77b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      caption: 'Workshop Session',
    },
    {
      url: 'https://images.unsplash.com/photo-1747763643906-52a16b37530e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      caption: 'Award Ceremony',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-blue-900 mb-4">Event Gallery</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Highlights and memorable moments from the Battle of Bytes auction event
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.url}
                  alt={image.caption}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-white text-lg">{image.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600">
            More photos coming soon! Follow us for the latest updates.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
