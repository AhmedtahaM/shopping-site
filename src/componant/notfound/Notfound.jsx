import React from "react";
function NotFound() {

    return (
        <div className="container1 text-center pt-6">

            <h1 className="font-bold text-3xl">404</h1>
            <p className="test text-slate-600 py-2" ><strong>File not found</strong></p>

            <p className="test text-slate-600 py-2" >
                The site configured at this address does not
                contain the requested file.
            </p>

            
<p className="test text-slate-600 py-2" >
If this is your site, make sure that the filename case matches the URL as well as any <br /> file permissions.
</p>
           
<p className="test text-slate-600 py-2" >
For root URLs (like http://example.com/) you must provide an index.html file
</p>
<p className="test text-slate-600 py-2" > <a href="https://docs.github.com/en/pages">Read the full documentation </a>
for more information about using GitHub Pages.
</p>

<p className="test text-slate-600 py-2" ><a href="https://www.githubstatus.com/">GitHub Status</a>___ <a href="https://x.com/githubstatus">@githubstatus</a></p>
<p className="test text-slate-600 py-2" >
<i className="fa-brands fa-github text-2xl"></i>
</p>
        </div>
    )
}
export default NotFound