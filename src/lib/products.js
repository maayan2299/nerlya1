import { supabase, supabaseUrl } from './supabase'

/**
 * Get all products with their main images
 */
export async function getProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
    throw error
  }

  return data || []
}

/**
 * Get a single product by ID with variants and gallery
 */
export async function getProductById(productId) {
  // Fetch product
  const { data: product, error: productError } = await supabase
    .from('products')
    .select('*')
    .eq('id', productId)
    .single()

  if (productError) {
    console.error('Error fetching product:', productError)
    throw productError
  }

  if (!product) {
    return null
  }

  // Fetch product variants
  const { data: variants, error: variantsError } = await supabase
    .from('product_variants')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: true })

  if (variantsError) {
    console.error('Error fetching variants:', variantsError)
  }

  // Fetch product gallery
  const { data: gallery, error: galleryError } = await supabase
    .from('product_gallery')
    .select('*')
    .eq('product_id', productId)
    .order('created_at', { ascending: true })

  if (galleryError) {
    console.error('Error fetching gallery:', galleryError)
  }

  return {
    ...product,
    variants: variants || [],
    gallery: gallery || [],
  }
}

/**
 * Get public URL for an image from Supabase Storage
 * The main_image_url column contains just the filename without extension, so we add .JPG extension (uppercase)
 * and build the full URL to the productimages bucket
 * URL format: https://[PROJECT_ID].supabase.co/storage/v1/object/public/productimages/[IMAGE_NAME].JPG
 */
export function getImageUrl(imagePath) {
  if (!imagePath) return null
  
  // If it's already a full URL, return it
  if (imagePath.startsWith('http')) {
    return imagePath
  }

  // Remove leading slash if present
  let imageName = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath
  
  // Add .JPG extension (uppercase) if the filename doesn't have an extension
  // Check if path doesn't end with a file extension (e.g., .JPG, .jpg, .png, .jpeg, etc.)
  if (!imageName.match(/\.[a-zA-Z0-9]+$/)) {
    imageName = imageName + '.JPG'
  }
  
  // Build the full URL explicitly: https://[PROJECT_ID].supabase.co/storage/v1/object/public/productimages/[IMAGE_NAME].JPG
  // Remove trailing slash from supabaseUrl if present
  const baseUrl = supabaseUrl.endsWith('/') ? supabaseUrl.slice(0, -1) : supabaseUrl
  return `${baseUrl}/storage/v1/object/public/productimages/${imageName}`
}

