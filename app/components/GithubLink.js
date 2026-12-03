export default function GithubLink() {
    return (
        <p className="text-lg max-w-2xl">
            The code for this project is on GitHub:{' '}
            <a
                href="https://github.com/jd10250/reactjs"
                className="text-blue-600 underline"
                target="_blank"
                rel="noreferrer"
            >
                github.com/jd10250/reactjs
            </a>
            . My final project will be with two other classmates and cover a kind of app that helps
            people who want to stop/reduce their screen time or social media time yet,
            keep them in the loop of things still going on. We intend to complete this by
            making it so users can upload videos and vote on them to determine which ones are most viewed
            deeming them most relevent.
        </p>
    );
}