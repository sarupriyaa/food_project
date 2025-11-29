import React from 'react'

const Home = () => {
  return (
    <div>
      <div className='div1'>
        <div className='hero'>
        <img className='hero-img' src="https://shef.com/homemade-food/wp-content/uploads/mediterranean-food-dinner-table-history.jpeg" alt="Delicious food" />
        <div className='hero-text'>
          <h1 className='hero-title'>
            Food Your Way
          </h1>
        </div>
        </div>      
      </div> 

      <div className='div2'>
        <div className='sub1'>
        <h3 className='hero-title2'>The easiest way to organize your recipes</h3>
        <p className='hero-text1'>RecipeBook is quick and easy way to collect, organize and share your favorite recipes across your mobile , tablet , PC and more.</p>
        </div>
        <div className='sub2'>
          <img className='img1' src="https://cdn.prod.website-files.com/63bb7fe09d70bb7dc8e86719/63c4e43459c35a2889466e8d_776-x-528-Add.webp" alt="" />
        </div>
      </div>

      <div className='div3'>
        <div className='sub3'>
        <h3 className='hero-title3'>Discover new dishes you'll love</h3>
        <p className='hero-text2'>Recipe communities on RecipeBook help you share and discover the recipes that fit your eating preferences , restrictions, need and more.</p>
        </div>
        <div className='sub4'>
        <img className='img2' src="https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/b5/66/78/b56678bb-cd2d-6a53-649f-ab9ddfc5679a/49afd315-9b5b-4bf8-a528-8bdff9c77e21_iPad_Landscape_03.jpg/643x0w.jpg" alt="" />
        </div>
      </div>

      <div className="div4">
          <div  className='sub6'>
          <h3 className="hero-title4">Save recipes from anywhere, instantly</h3>
          <p>Save, add, customize and organize recipes across all your devices with CookEasy.</p>
          <p>Save from your phone or computer, share from social media.</p>
          </div>
          <div className="sub5">
          <img className='img3' src="https://www.flavorish.ai/_next/static/media/features.fe323f07.png" alt="" />
        </div>

      </div>

      <div className='div5'>
        <div className='sub8'>
        <img className='img4' src="https://samsungfood.com/wp-content/uploads/2023/08/improve_nutri_content.jpg" alt="" />
        </div>
        <div className='sub7'>
        <h2>Meet your health goals</h2><br /><br /><br />
        <p>Unlock your detailed nutritional info and calorie counts for any recipe you save to RecipeBook even recipes you build yourself.
          See how much easier it is to eat healthily when you know what's in your food.
        </p>
        <br /><br /><br />
        <p className='para'>Unlock recipe nutrition</p>
        <hr />
        </div>
      </div>

      <div className='div6'>
        <div className='sub10'>
        <h1 className='title'>RecipeBook</h1><br />
        <h3>Your ultimate kitchen companion.</h3><br />
        <a href="/login"
        target='_blank'
        rel='noopener noreferrer'
        >
        <button className='button1'>GET STARTED</button></a><br /><br />
        <p>RecipeBook is free to try, so jump to see what all the fuss is about!</p>
        </div>
        <div className='sub9'>
        <img className='img5' src="https://htmlburger.com/blog/wp-content/uploads/2023/03/Food-App-Design-Foodei-by-Ali-Husni.gif" alt="" />
        </div>
      </div>
    </div>
  )
}

export default Home
