import { client } from "../../../sanity/lib/client";

export async function getExperienceData() {
  const res = await client.fetch(`*[_type == 'experienceBanner'] {
  
    Residential,
    Area,
    Experience,
  
  }`);
  return res;
}
export async function getHeroDataAAA(title: string) {
  const res =
    await client.fetch(`*[_type == 'homeSection' && title match '${title}*'] {
    slogan,
    
      description,
      _id,
      roundBar,
      heroTitle,
  }`);
  return res;
}

export async function getHomeData() {
  const res = await client.fetch(`*[_type == 'homeSection'] {
    slogan,
      description,
      _id,
      roundBar,
      heroTitle,
  }`);
  return res;
}

export async function getTestimonialData() {
  const res = await client.fetch(`
  *[_type == "testimonials"] {
    title,
   customerName,
   "description": description[0].children[0].text,
      Stars,
      bgColor,
      textColor,
    "image": image[0].asset->url,
      }
  `);
  return res;
}

export async function getProjectData() {
  const res = await client.fetch(`
  *[_type == 'Projects']{
    projectTitle,
    placeName,

    "id":_id,
      "slug":slug.current,
      "image": image[0].asset->url,
  }  `);
  return res;
}

export async function getFaqData() {
  const res = await client.fetch(`
  *[_type == 'Faq']{
    title,
      question,
      answer
  }  `);
  return res;
}

export async function getSpecificProjectData(slug: any) {
  const res = await client.fetch(`
  *[_type == 'Projects' && slug.current=='${slug}']{
    projectTitle,
    placeName,

      "slug":slug.current,
      "image": image[].asset->url,
  }
  
  `);
  return res;
}

export async function getTeamData() {
  const res = await client.fetch(`

  
     *[_type == "TeamMembers" ] {
      memberName,
      position,
      "memberImage": memberImage.asset->url
    }
  
  
  `);
  return res;
}

export async function getSpecificBlog(slug: any) {
  const res =
    await client.fetch(`  *[_type == 'blogs' && slug.current=='${slug}'] {
    _id,
    "description":description[0].children[0].text,
    blogTitle,
    blogHeading,
    "category": category->title,
    "blogWriter": blogWriter[]->{
      title,
      name,
      "slug":slug.current,
      date,
      "image": image.asset->url
    },
    "image": image[0].asset->url
  }`);
  return res;
}


export async function getBlogsByCategory(
  category: any,
  from: number,
  to: number
) {
  const res = await client.fetch(`
  *[_type == 'blogs' && category->title == '${category}'] | order(publishedAt desc) [${from}...${to}] {
    _id,
    "description": description[0].children[0].text,
    blogTitle,
    "slug":slug.current,
    blogHeading,
    "category": category->title,
    "blogWriter": blogWriter[]->{
      title,
      name,
      date,
      "image": image.asset->url
    },
    "image": image[0].asset->url,
    "publishedAt": publishedAt
  }`);
  const totalBlogs = await client.fetch(`
    count(*[_type == 'blogs' && category->title == '${category}'])
  `);
  return { data: res, totalBlogs: totalBlogs };
}

export async function getServiceCards() {
  const res = await client.fetch(`
  *[_type == 'ServicesItems']{
    "image":image.asset->url,
     serviceName,
       ServicDetails,
       textColor,
      bgColor
   }`);
  return res;
}

export async function getClients(){
  const res = await client.fetch(`
    
 *[_type == "Clients" ]{
  "image": image[].asset->url,
}`);
  return res;
}