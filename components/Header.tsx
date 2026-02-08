type HeaderProps = {
    title: string;
    comment: string;
}

export function Header(headerProps: HeaderProps) {
    return (
        <header className={"border-b mb-6"}>
            <h1 className={"text-3xl font-bold text-blue-600 pb-4"}>{headerProps.title}</h1>
            <p className={"text-gray-500"}>{headerProps.comment}</p>
        </header>
    )
}