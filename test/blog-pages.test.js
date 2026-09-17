import test from 'node:test'
import assert from 'node:assert/strict'
import { blogLanguages, blogPath, blogPostLanguages, blogPostPath, blogPosts, matchBlog } from '../src/blogData.js'

test('blog posts have stable localized routes and publish metadata',()=>{
  assert.ok(blogPosts.length>=3)
  for(const [index,post] of blogPosts.entries()){
    assert.match(post.date,/^\d{4}-\d{2}-\d{2}$/)
    assert.match(post.updated,/^\d{4}-\d{2}-\d{2}$/)
    for(const language of blogPostLanguages(post)){
      const pathname=blogPath(post.slug,language)
      assert.deepEqual(matchBlog(pathname),{language,index,slug:post.slug})
      assert.ok(post.title[language])
      assert.ok(post.description[language])
      assert.ok(post.sections[language].length>=5)
    }
    for(const language of blogLanguages.filter(code=>!blogPostLanguages(post).includes(code))){
      assert.equal(matchBlog(blogPath(post.slug,language)),null)
      assert.equal(blogPostPath(post,language),blogPath(post.slug,'en'))
    }
  }
})
