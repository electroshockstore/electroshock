import { memo } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, MapPinOff } from 'lucide-react';

const AdditionalInfoSection = memo(() => {
  // Animation variants - GPU-accelerated properties only
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.div
      className="relative py-8 sm:py-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
    >
      {/* Card tinta brutalista (mismo lenguaje en mobile y desktop) */}
      <motion.div
        className="relative overflow-hidden border-[3px] border-[#0e0e0e] bg-[#0e0e0e] p-5 shadow-[8px_8px_0_0_rgba(14,14,14,0.3)] sm:p-8 md:p-10"
        variants={itemVariants}
      >
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#c8f519]" />

        <div className="relative flex flex-col items-center gap-5 md:flex-row md:items-start sm:gap-8">

          {/* Icono */}
          <motion.div className="relative flex-shrink-0" variants={itemVariants}>
            <div className="relative border-2 border-[#c8f519] bg-[#161616] p-4 shadow-[4px_4px_0_0_rgba(200,245,25,0.25)] sm:p-6">
              <AlertTriangle className="h-8 w-8 text-[#c8f519] sm:h-12 sm:w-12" strokeWidth={2.5} />
            </div>
          </motion.div>

          {/* Contenido de Texto */}
          <motion.div
            className="flex-1 text-center md:text-left"
            variants={itemVariants}
          >
            <motion.div
              className="mb-3 inline-flex items-center gap-2 bg-[#c8f519] px-2.5 py-1 sm:mb-4"
              variants={itemVariants}
            >
              <Clock className="h-3 w-3 text-[#0e0e0e] sm:h-3.5 sm:w-3.5" />
              <span className="landing-mono text-[9px] font-black uppercase tracking-[0.2em] text-[#0e0e0e] sm:text-[10px]">
                Aviso de Disponibilidad
              </span>
            </motion.div>

            <motion.h3
              className="mb-3 text-xl font-black leading-tight tracking-tight text-white sm:mb-4 sm:text-3xl md:text-4xl"
              variants={itemVariants}
            >
              Importante sobre <span className="text-[#c8f519]">los horarios</span>
            </motion.h3>

            <motion.div className="space-y-3 sm:space-y-4" variants={itemVariants}>
              <p className="text-base font-medium leading-relaxed text-gray-200 sm:text-xl">
                <strong className="font-black text-[#c8f519]">solo en los puntos de retiro seguros</strong>,
                no se viaja a otro lado por falta de tiempo.
              </p>

              <div className="flex items-start gap-2.5 border border-white/10 bg-white/[0.04] p-3 sm:gap-3 sm:p-4">
                <MapPinOff className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-500 sm:mt-1 sm:h-5 sm:w-5" />
                <p className="text-sm leading-relaxed text-gray-400 sm:text-base">
                  Por favor, coordinar con <span className="font-bold text-white">anticipación</span>.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Barra decorativa inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#c8f519]" />
      </motion.div>
    </motion.div>
  );
});

AdditionalInfoSection.displayName = 'AdditionalInfoSection';

export default AdditionalInfoSection;
