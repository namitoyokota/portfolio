import SelfieImageSrc from '@/assets/selfie.jpg';
import { RECOMMENDATION_LIST } from '../data/recommendation-list';
import { SOCIAL_MEDIA_LIST } from '../data/social-media-list';
import { RecommendationCard } from './RecommendationCard';
import { SocialMediaCard } from './SocialMediaCard';

export const Home = () => {
  const startYear = 2021;
  const startMonth = 0;
  const now = new Date();
  const monthsOfExperience = (now.getFullYear() - startYear) * 12 + now.getMonth() - startMonth;
  const yearsOfExperience = Math.ceil(monthsOfExperience / 12);

  return (
    <>
      <div className="grid grid-cols-[80px_auto] items-center gap-4">
        {/* Profile Image */}
        <img src={SelfieImageSrc} alt="Profile" className="rounded-full border-2 border-gray-200" />

        <div className="flex flex-col">
          {/* Page Title */}
          <h1 className="text-2xl font-bold text-black">Hi, I&apos;m Namito 👋🏼</h1>

          {/* Description */}
          <span>
            Senior Frontend Engineer at{' '}
            <a href="https://www.geico.com/" target="_blank" rel="noreferrer" className="underline decoration-2">
              GEICO
            </a>
          </span>
        </div>
      </div>

      {/* Subtitle */}
      <p>
        I am a <span className="font-semibold">full-stack developer</span> with{' '}
        <span className="font-semibold">
          {yearsOfExperience} {yearsOfExperience === 1 ? 'year' : 'years'} of experience
        </span>{' '}
        based in <span className="font-semibold">Huntsville, Alabama</span>. Over the years, I&apos;ve contributed to
        the development of cutting-edge SaaS products for mid-size and large companies, helping deliver scalable,
        high-impact web applications that solve real business problems.{' '}
      </p>
      <p>
        At the core of who I am is my faith in <span className="font-semibold">Jesus Christ</span>. He is the foundation
        of my life, guiding my values, decisions, and the way I treat others both personally and professionally.
      </p>

      {/* Social Media */}
      <div className="flex flex-row gap-2">
        {SOCIAL_MEDIA_LIST.map((socialMedia) => (
          <SocialMediaCard key={socialMedia.name} socialMedia={socialMedia} />
        ))}
      </div>

      {/* Recommendations */}
      <ul className="list-none gap-2 [column-count:1] sm:[column-count:1] md:[column-count:2]">
        {RECOMMENDATION_LIST.map((recommendation) => (
          <RecommendationCard key={recommendation.name} recommendation={recommendation} />
        ))}
      </ul>
    </>
  );
};
