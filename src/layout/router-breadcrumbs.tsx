import { Link, useLocation } from "react-router";
import {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

function capitalize(word: string) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

export function RouterBreadcrumbs() {
    const location = useLocation();
    const segments = location.pathname.split("/").filter(Boolean);

    return (
        <Breadcrumb>
            <BreadcrumbList>
                {segments.map((segment, idx) => {
                    const path = "/" + segments.slice(0, idx + 1).join("/");
                    const isLast = idx === segments.length - 1;

                    return (
                        <BreadcrumbItem key={path}>
                            {!isLast ? (
                                <>
                                    <BreadcrumbLink asChild>
                                        <Link to={path}>
                                            {capitalize(segment)}
                                        </Link>
                                    </BreadcrumbLink>
                                    <BreadcrumbSeparator className="hidden md:block" />
                                </>
                            ) : (
                                <BreadcrumbPage>
                                    {capitalize(segment)}
                                </BreadcrumbPage>
                            )}
                        </BreadcrumbItem>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
