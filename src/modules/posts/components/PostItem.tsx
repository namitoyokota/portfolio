import { SlideUpCard } from '@/components/SlideUpCard';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Post } from '../lib/post';

interface PostItemProps {
  post: Post;
}

interface PostItemRowProps {
  children: React.ReactNode;
}

export const PostItemRow = ({ children }: PostItemRowProps) => {
  return (
    <SlideUpCard>
      <li className="flex items-center gap-3 py-1">
        <div className="flex items-center rounded-md bg-gray-200 px-1.5 py-1 text-gray-600">
          <FontAwesomeIcon icon={faArrowRight} className="rotate-315" />
        </div>
        {children}
      </li>
    </SlideUpCard>
  );
};

export const PostItem = ({ post }: PostItemProps) => {
  return (
    <PostItemRow>
      <a href={post.url} target="_blank" rel="noreferrer" className="font-semibold">
        {post.title}
      </a>
      <span className="hidden text-sm text-gray-400 sm:block">{new Date(post.publishedAt).toLocaleDateString()}</span>
    </PostItemRow>
  );
};
