
import Image from 'next/image';
import SocialLinks from '@/components/ui/socialLinks';
import { site } from '@/data/site';

export default function Footer() {
  return (
    <footer
      id="contacts"
      className="border-t border-olive/15 bg-cream pt-10 pb-6 sm:pt-12"
    >
      <div className="site-container">

        {/* Основная часть футера */}
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">

          {/* Имя и логотип */}
          <div>
            <a
              href="#top"
              className="
                inline-flex items-center gap-3
                text-base font-semibold text-forest
                transition-colors hover:text-olive
              "
            >
              <Image
                src="/icons/logo-aloe.svg"
                alt=""
                width={36}
                height={36}
              />

              {site.brand}
            </a>

            <p className="mt-3 text-sm leading-relaxed text-forest/75">
              Нутрициолог-консультант
              <br />
              по питанию и образу жизни
            </p>
          </div>

          {/* Контакты */}
          <div className="sm:min-w-[230px]">
            <h2 className="mb-2 text-base font-semibold text-forest">
              Контакты
            </h2>

            <SocialLinks variant="text" />
          </div>

        </div>

        {/* Нижняя часть футера */}
        <div
          className="
            mt-8 flex flex-col gap-4
            border-t border-olive/20 pt-6
            md:flex-row md:items-center md:justify-between
          "
        >
          <p className="max-w-[650px] text-xs leading-relaxed text-forest/65">
            Материалы сайта носят информационный характер.
            Консультация нутрициолога не заменяет
            диагностику и лечение у врача.
          </p>

          <span className="shrink-0 text-xs text-forest/65">
            © 2026 {site.brand}
          </span>
        </div>

      </div>
    </footer>
  );
}
