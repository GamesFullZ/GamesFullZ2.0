import React from 'react';
import Image from 'next/image';

const AdvertisementBanner = () => {
  return (
    <section className="mx-auto my-10 flex w-full max-w-3xl justify-center">
      <div className="hidden h-[70px] w-[720px] overflow-hidden rounded-xl bg-card md:flex lg:h-[90px]">
        <a
          href="https://click.picvenxs.com/6jH5ISEN"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-full w-full"
          aria-label="Promotional advertisement"
        >
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/netflix-1755311466909-1.jpg?"
            alt="Promotional banner with -90% discount offer for a subscription"
            fill
            style={{ objectFit: 'cover' }}
            sizes="720px"
            className="transition-opacity duration-500"
          />
        </a>
      </div>
    </section>
  );
};

export default AdvertisementBanner;