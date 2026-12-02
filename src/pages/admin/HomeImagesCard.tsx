import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { HOME_IMAGE_SLOTS, homeImagesOf, type HomeImageGroup, type HomeImageKey, type HomeImages } from '@/lib/homeImages';
import type { SiteSettings } from '@/services/content';
import { ImageUpload } from './ImageUpload';
import { Button, Card, errorMessage, FieldLabel, useToast } from './ui';

const GROUPS: { name: HomeImageGroup; title: string; note?: string }[] = [
  { name: 'Hero', title: 'Home page · background' },
  { name: 'Welcome section', title: 'Home page · welcome section' },
  { name: 'Our services cards', title: 'Home page · “Our services” cards' },
  { name: 'Page banners', title: 'Page banners (About, Hospitality, Events and the other menu pages)', note: 'The photo behind the title at the top of each page.' },
];

/** Upload, replace or remove the website photos (home page and page banners). Saved separately from the other site settings. */
export const HomeImagesCard: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const toast = useToast();
  const qc = useQueryClient();
  const [images, setImages] = useState<HomeImages>(() => homeImagesOf(settings));
  const [dirty, setDirty] = useState(false);

  const change = (key: HomeImageKey, url: string) => {
    setImages((prev) => ({ ...prev, [key]: url.trim() }));
    setDirty(true);
  };

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from('site_settings').update({ home_images: images }).eq('id', 1);
      if (error) throw error;
    },
    onSuccess: () => {
      setDirty(false);
      toast.success('Website photos saved. The website now shows them.');
      qc.invalidateQueries({ queryKey: ['site_settings'] });
    },
    onError: (e) => {
      const msg = errorMessage(e);
      toast.error(/home_images/i.test(msg) ? 'The database needs a one-time update before photos can be saved. Ask your developer to apply the latest migration.' : msg);
    },
  });

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
        <div>
          <h2 className="font-serif text-lg font-bold">Website photos</h2>
          <p className="text-xs text-stone-600 mt-1 max-w-2xl">
            Upload, replace or remove the photos on the home page and the banner photo of each menu page. A removed photo is simply left out of the page. Press “Save photos” to publish your changes.
          </p>
        </div>
        <Button type="button" onClick={() => save.mutate()} loading={save.isPending} disabled={!dirty}>
          Save photos
        </Button>
      </div>

      {GROUPS.map((group) => (
        <div key={group.name} className="mt-6">
          <h3 className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-stone-500">{group.title}</h3>
          {group.note && <p className="text-xs text-stone-500 mt-1">{group.note}</p>}
          <div className="mt-3 space-y-5">
            {HOME_IMAGE_SLOTS.filter((s) => s.group === group.name).map((slot) => (
              <FieldLabel key={slot.key} label={slot.label} htmlFor={`home-img-${slot.key}`} hint={'hint' in slot ? slot.hint : undefined}>
                <ImageUpload id={`home-img-${slot.key}`} folder="home" value={images[slot.key]} onChange={(url) => change(slot.key, url)} />
              </FieldLabel>
            ))}
          </div>
        </div>
      ))}
    </Card>
  );
};
