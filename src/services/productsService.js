import { collection, getDocs, doc, getDoc, addDoc } from 'firebase/firestore';
import { db } from './firebase';
import { products as mockProducts } from '../data/products';

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const USE_FIREBASE = true;

export const getProducts = async () => {
  if (USE_FIREBASE) {
    try {
      console.log("Obteniendo productos de Firestore...");
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsArray = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      console.log(`Productos obtenidos: ${productsArray.length}`);
      return productsArray;
    } catch (error) {
      console.error("Error obteniendo productos:", error);
      await sleep(500);
      return mockProducts;
    }
  } else {
    console.log("Usando productos simulados...");
    await sleep(500);
    return mockProducts;
  }
};

export const getProductById = async (id) => {
  if (USE_FIREBASE) {
    try {
      console.log(`Obteniendo producto ${id} de Firestore...`);
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        const product = mockProducts.find(p => p.id === id);
        if (product) {
          return product;
        }
        throw new Error("Producto no encontrado");
      }
    } catch (error) {
      console.error("Error obteniendo producto:", error);
      await sleep(500);
      const product = mockProducts.find(p => p.id === id);
      if (product) {
        return product;
      } else {
        throw new Error("Producto no encontrado");
      }
    }
  } else {
    console.log(`Usando producto simulado para ID ${id}...`);
    await sleep(500);
    const product = mockProducts.find(p => p.id === id);
    if (product) {
      return product;
    } else {
      throw new Error("Producto no encontrado");
    }
  }
};

export const uploadProductsToFirestore = async () => {
  try {
    console.log("Verificando productos en Firestore...");
    const querySnapshot = await getDocs(collection(db, 'products'));
    
    console.log("Resultado consulta:");
    console.log("Total documentos:", querySnapshot.size);
    console.log("Esta vacio:", querySnapshot.empty);
    
    querySnapshot.forEach((doc) => {
      console.log(`Documento: ID=${doc.id}, Nombre:`, doc.data().name);
    });
    
    if (querySnapshot.empty) {
      console.log("Firestore vacio. Subiendo productos...");
      const productsCollection = collection(db, 'products');
      
      let count = 0;
      for (const product of mockProducts) {
        const productData = {
          name: product.name,
          price: product.price,
          description: product.description,
          image: product.image,
          category: product.category,
          stock: product.stock
        };
        
        await addDoc(productsCollection, productData);
        count++;
        console.log(`Subido producto ${count}/${mockProducts.length}: ${product.name}`);
      }
      
      console.log(`${count} productos subidos.`);
      return true;
    } else {
      console.log("Firestore ya tiene productos.");
      console.log(`Productos existentes: ${querySnapshot.size}`);
      return false;
    }
  } catch (error) {
    console.error("Error subiendo productos:", error);
    console.error("Error detalle:", error.message);
    return false;
  }
};

export const forceUploadProducts = async () => {
  try {
    console.log("Forzando subida de productos...");
    
    const productsCollection = collection(db, 'products');
    
    let count = 0;
    for (const product of mockProducts) {
      const productData = {
        name: product.name,
        price: product.price,
        description: product.description,
        image: product.image,
        category: product.category,
        stock: product.stock,
        uploadedAt: new Date().toISOString()
      };
      
      await addDoc(productsCollection, productData);
      count++;
      console.log(`Subido producto ${count}: ${product.name}`);
    }
    
    console.log(`${count} productos subidos.`);
    return true;
    
  } catch (error) {
    console.error("Error en subida forzada:", error);
    return false;
  }
};