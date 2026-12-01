import axios from "axios";
import Markdown from "markdown-to-jsx";
import React, { Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import Spinner from "../components/Spinner";

function BlogDetails(props) {
  const params = useParams();
  const [content, setContent] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const blogId = params.id;
  const blogFile = params.title;
  const fileName = `${blogFile}.md`;

  useEffect(() => {
    let active = true;
    const loadArticle = async () => {
      try {
        const response = await axios.get("/api/blog");
        const article = response.data.find((post) => {
          const slug = post.filesource.split("/").pop().replace(/\.md$/, "");
          return String(post.id) === blogId && slug === blogFile;
        });
        if (!article) throw new Error("Article not found");
        const module = await import(`../blog/${fileName}`);
        const contentResponse = await fetch(module.default);
        if (!contentResponse.ok) throw new Error("Article content unavailable");
        const articleContent = await contentResponse.text();
        if (active) setContent(articleContent);
      } catch {
        if (active) setUnavailable(true);
      }
    };
    loadArticle();
    return () => { active = false; };
  }, [blogFile, blogId, fileName]);

  return (
    <Layout>
      <Helmet>
        <title>{unavailable ? "Article unavailable" : `${blogFile} | Shubham Joshi`}</title>
        <meta
          name="description"
          content="Articles and notes from Shubham Joshi."
        />
      </Helmet>
      <Suspense fallback={<Spinner />}>
        <div className="mi-blog-details mi-section mi-padding-top mi-padding-bottom">
          <div className="container">
            {unavailable ? (
              <div role="status">
                <h2>Article unavailable</h2>
                <p>This article is no longer available.</p>
                <Link to="/blogs">Back to writing</Link>
              </div>
            ) : <Markdown>{content}</Markdown>}
          </div>
        </div>
      </Suspense>
    </Layout>
  );
}

export default BlogDetails;
