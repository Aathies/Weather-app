import React, { useState } from 'react';
import { Share2, Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import { toast } from 'sonner';
import { useWeatherStore } from '../../store/weatherStore';

export const ShareCard: React.FC = () => {
  const { currentWeather } = useWeatherStore();
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    const targetElement = document.getElementById('hero-weather-card');
    if (!targetElement || !currentWeather) {
      toast.error('Unable to find shareable weather details card');
      return;
    }

    setIsSharing(true);
    toast.loading('Preparing weather card to share...', { id: 'share-toast' });

    try {
      // Capture elements with canvas (using transparent background)
      const canvas = await html2canvas(targetElement, {
        backgroundColor: null,
        useCORS: true,
        scale: 2, // higher resolution
      });

      const fileName = `atmosai-${currentWeather.name.toLowerCase()}-${Date.now()}.png`;

      // Check for Web Share API support (on mobile/secure origins)
      if (navigator.share && navigator.canShare) {
        canvas.toBlob(async (blob) => {
          if (!blob) {
            toast.error('Failed to prepare image blob', { id: 'share-toast' });
            return;
          }
          const file = new File([blob], fileName, { type: 'image/png' });
          
          if (navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({
                files: [file],
                title: `Weather in ${currentWeather.name}`,
                text: `Check out the current weather in ${currentWeather.name}: ${Math.round(
                  currentWeather.main.temp
                )}°C and ${currentWeather.weather[0]?.description}`,
              });
              toast.success('Shared successfully!', { id: 'share-toast' });
            } catch (err: any) {
              if (err.name !== 'AbortError') {
                toast.error('Sharing failed', { id: 'share-toast' });
              } else {
                toast.dismiss('share-toast');
              }
            }
          } else {
            downloadFallback(canvas, fileName);
          }
        }, 'image/png');
      } else {
        downloadFallback(canvas, fileName);
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to capture weather image', { id: 'share-toast' });
    } finally {
      setIsSharing(false);
    }
  };

  const downloadFallback = (canvas: HTMLCanvasElement, name: string) => {
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = name;
    link.href = dataUrl;
    link.click();
    toast.success('Weather card downloaded!', { id: 'share-toast' });
  };

  if (!currentWeather) return null;

  return (
    <button
      type="button"
      onClick={handleShare}
      disabled={isSharing}
      className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all duration-300 shadow-lg disabled:opacity-50 active:scale-95 flex items-center justify-center"
      title="Share current weather card"
    >
      <Share2 className="w-4.5 h-4.5" />
    </button>
  );
};
