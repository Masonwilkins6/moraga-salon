import { Metadata } from 'next';

import { Container } from '@/components/Container';
import { GalleryGrid } from '@/components/GalleryGrid';
import { PageHero } from '@/components/PageHero';
import { siteContent } from '@/content/site-content';

export const metadata: Metadata = {
  title: 'Gallery | Moraga Salon',
  description: 'View hairstyle and color inspiration from Moraga Salon in San Diego.'
};

export default function GalleryPage() {
  return (
    <>
      <PageHero description="Placeholder images are organized for easy replacement." title="Salon Gallery" />
      <Container className="py-12">
        <GalleryGrid items={siteContent.gallery} />
      </Container>
    </>
  );
}
