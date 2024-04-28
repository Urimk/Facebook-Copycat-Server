const net = require('net');

const sendMsg = async (client, msg) => {
  return new Promise((resolve, reject) => {
    client.write(msg);
    client.on('data', data => {
      //switch case that blocks urls only for true true
      if (data.toString() == 'true true') {
        //url was in the filter, dont allow it
        resolve(false);
      }
      resolve(true);
    });
    client.on('error', error => {
      reject(error);
    });
  });
}

const allowPost = async (content) => {
  //need to check if true or false is returned if url should be blocked

  const PORT = 5555;
  const HOST = '127.0.0.1';

  const pattern = /(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z0-9]{2,}(\.[a-zA-Z0-9]{2,})(\.[a-zA-Z0-9]{2,})?/g;
  const matches = [...content.matchAll(pattern)];

  const filterPromises = matches.map(async match => {
    const client = new net.Socket();
    try {
      client.connect(PORT, HOST);
      // match[0] is the entire matched expression (the url- match[1] would be a group)
      const result = await sendMsg(client, '2 ' + match[0]);
      return result;
    }
    catch (error) {
      throw error;
    }
    finally {
      client.end();
    }
  });



  try {
    const results = await Promise.all(filterPromises);
    console.log("RETURNAL: ", results);
    return !results.includes(false); //return false is a url is blacklisted
  }
  catch (error) {
    // if can connect to bloom server allow all posts- not real life senario
    return true;
  }

}

const initBloom = async (inits, urls) => {

  const PORT = 5555;
  const HOST = '127.0.0.1';

  const initPromise = new Promise((resolve, reject) => {
    const client = new net.Socket();
    client.connect(PORT, HOST, () => {
      client.write(inits)
    });
    client.on('data', () => {
      resolve();
      client.end();
    });
    client.on('error', error => {
      reject(error);
      client.destroy();
    })
  });



  const filterPromises = urls.map(async url => {
    return new Promise((resolve, reject) => {
      const client = new net.Socket();
      client.connect(PORT, HOST, () => {
        // match[0] is the entire matched expression (the url- match[1] would be a group)
        sendMsg(client, '1 ' + url)
          .then(result => resolve(result))
          .catch(error => reject(error))
          .finally(() => client.end());
      });
      client.on('error', error => {
        reject(error);
        client.destroy();
      })
    });
  });


  try {
    await initPromise;
    //init params sent bloomfilter was initialized
    await Promise.all(filterPromises);
    return true;

  }
  catch (error) {
    //initialization failed
    return false;
  }

}

module.exports = {
  initBloom,
  allowPost
}
