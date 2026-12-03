
import BookingLink from '@/components/ui/BookingLink';
import SocialLinks from '@/components/ui/socialLinks';
import BookingInfo from '@/components/sections/BookingInfo';
import { site, copy } from '@/data/site';

export default function Booking() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="
        scroll-mt-[100px] bg-[#E5EDDC]
        pt-15 pb-18 md:pt-14 md:pb-14
        lg:pt-20 lg:pb-16
      "
    >
      <div
        className="
          site-container mx-auto flex max-w-[850px]
          flex-col items-center text-center
        "
      >
        <p className="section-kicker">
          {copy.booking.eyebrow}
        </p>

        <h2 id="booking-title" className="section-title mt-4">
          {copy.booking.heading}{' '}
          <span>{copy.booking.headingAccent}</span>
        </h2>

        <p className="mt-5 max-w-[600px] text-base leading-relaxed text-forest/80 sm:text-lg">
          {copy.booking.lead}
        </p>

        {/* Способы связи */}
        <div className="mt-10 flex w-full flex-col items-center">

          {site.bookingUrl && (
            <BookingLink
              href={site.bookingUrl}
              className="w-full sm:w-auto sm:min-w-[280px]"
            >
              Запись по WhatsApp
            </BookingLink>
          )}

          <p className="mt-6 mb-4 text-sm text-forest/75">
            Либо другим удобным для вас способом
          </p>

          <SocialLinks
            variant="buttons"
            className="w-full"
          />

        </div>

        <BookingInfo />
      </div>
    </section>
  );
}
