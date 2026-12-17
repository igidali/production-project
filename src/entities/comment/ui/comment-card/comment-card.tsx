import { memo } from 'react';
import { classNames } from 'shared/lib/classNames';
import { Avatar } from 'shared/ui/avatar';
import { Skeleton } from 'shared/ui/skeleton';
import { Text } from 'shared/ui/text';
import { Comment } from '../../model/types/comment';
import cls from './comment-card.module.scss';

interface CommentCardProps {
  className?: string;
  comment: Comment;
  isLoading?: boolean;
}

export const CommentCard = memo((props: CommentCardProps) => {
  const { className, comment, isLoading } = props;

  if (isLoading) {
    <div className={classNames(cls.CommentCard, {}, [className])}>
      <div className={cls.header}>
        <Skeleton width={30} height={30} border="50%" />
        <Skeleton className={cls.username} height={16} width={100} />
      </div>
      <Skeleton className={cls.text} width={'100%'} height={50} />
    </div>;
  }

  return (
    <div className={classNames(cls.CommentCard, {}, [className])}>
      <div className={cls.header}>
        {comment.user.avatar && <Avatar size={30} src={comment.user.avatar} />}
        <Text className={cls.username} text={comment.user.username} />
      </div>
      <Text className={cls.text} text={comment.text} />
    </div>
  );
});
