import { home } from '@/routes';
import { type SharedData } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

const AUTH_IMAGE = '/images/folder-1/image3.jpg';
const PRIMARY_OVERLAY = '#5b1a2a';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: PropsWithChildren<AuthLayoutProps>) {
    const { name } = usePage<SharedData>().props;
    const brandName = 'Bénin Culture';

    return (
        <div className="flex min-h-svh flex-col bg-white text-foreground lg:flex-row">
            <div className="relative hidden w-full lg:flex lg:w-1/2">
                <div className="absolute inset-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${AUTH_IMAGE})` }}
                    />
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundColor: PRIMARY_OVERLAY,
                            opacity: 0.82,
                        }}
                    />
                </div>
            </div>

            <div className="flex w-full items-center justify-center px-6 py-10 sm:px-10 lg:w-1/2">
                <div className="w-full max-w-sm space-y-8">
                    <Link
                        href={home()}
                        className="flex items-center justify-center text-lg font-semibold tracking-wide text-primary"
                    >
                        {brandName}
                    </Link>

                    <div className="space-y-2 text-center">
                        <h1 className="text-2xl font-semibold text-foreground">
                            {title}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
