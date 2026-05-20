const AWS = require("aws-sdk");

const ssm = new AWS.SSM();

module.exports.getParameter = async () => {
  try {
    const result = await ssm
      .getParameter({
        Name: "/role/ssm/api-key",
        WithDecryption: true,
      })
      .promise();

    return {
      statusCode: 200,
      body: JSON.stringify({
        value: result.Parameter.Value,
      }),
    };
  } catch (error) {
    console.error("ERROR:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: error.message,
      }),
    };
  }
};