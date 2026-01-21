import { Card, CardTitle } from '@/components/ui/card'
import { Eye, Heart } from 'lucide-react';
import { formatNumber } from '@/lib/utils';
import Image from 'next/image';
interface StoryCardProps {
    title: string;
    views: number;
    likes: number;
    image: string;
}
const StoryCard = ({ title, views, likes, image }: StoryCardProps) => {
    return (
        <div className=''>
            <Card className=''>
                <div>
                    <Image src={image} alt="Story" width={300} height={400} className="object-cover" />
                </div>
                <CardTitle className='px-4'>
                    {title}

                </CardTitle>
                <div className='flex justify-between px-4 text-sm'>
                    <p className='flex items-center gap-2'> <Eye className='size-4' /> {formatNumber(views)}</p>
                    <p className='flex items-center gap-2'> <Heart className='size-4' /> {formatNumber(likes)}</p>
                </div>

            </Card>
        </div>
    )
}

export default StoryCard