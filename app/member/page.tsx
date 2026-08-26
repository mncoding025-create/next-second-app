//Basic Routing -> /member
export default function Page() {
    return (
        <div>
            <h1>Member Page</h1>
            <hr />
            Link to <a href="/member/vip/vip0001/somchai/50">Member VIP</a>
            <br />
            Link to <a href="/member/normal/n0001">Member Normal</a>
            <br />
        </div>
    );
}