import React from 'react';
import { Play } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section className="pt-8 pb-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="relative aspect-video bg-slate-100 rounded-[2.5rem] shadow-xl overflow-hidden border-4 border-white flex items-center justify-center">
          {/* YouTube embed placeholder */}
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/tRugaViQccA?si=r9J_w5xSM7Hol2fs"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </div>
        <p className="mt-6 text-center text-slate-600 font-medium text-lg">
          Through this partnership, MVA positions its students at the forefront of an evolving educational landscape – one that recognises not only what students know, but how effectively they apply that knowledge in complex, real-world contexts.
        </p>
      </div>
    </section>
  );
};

export default VideoSection;
