# `provider` Submodule <a name="`provider` Submodule" id="@cdktn/provider-aws.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AwsProvider <a name="AwsProvider" id="@cdktn/provider-aws.provider.AwsProvider"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs | aws}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.provider.AwsProvider.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProvider(Construct Scope, string Id, AwsProviderConfig Config = null);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig">AwsProviderConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Optional</sup> <a name="Config" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.provider.AwsProviderConfig">AwsProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAccessKey">ResetAccessKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAlias">ResetAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds">ResetAllowedAccountIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole">ResetAssumeRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity">ResetAssumeRoleWithWebIdentity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle">ResetCustomCaBundle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags">ResetDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint">ResetEc2MetadataServiceEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode">ResetEc2MetadataServiceEndpointMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEndpoints">ResetEndpoints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds">ResetForbiddenAccountIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy">ResetHttpProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy">ResetHttpsProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags">ResetIgnoreTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetInsecure">ResetInsecure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries">ResetMaxRetries</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetNoProxy">ResetNoProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetProfile">ResetProfile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRetryMode">ResetRetryMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint">ResetS3UsEast1RegionalEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle">ResetS3UsePathStyle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSecretKey">ResetSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles">ResetSharedConfigFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles">ResetSharedCredentialsFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation">ResetSkipCredentialsValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck">ResetSkipMetadataApiCheck</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation">ResetSkipRegionValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId">ResetSkipRequestingAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetStsRegion">ResetStsRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance">ResetTagPolicyCompliance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity">ResetTokenBucketRateLimiterCapacity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint">ResetUseDualstackEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint">ResetUseFipsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUserAgent">ResetUserAgent</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.provider.AwsProvider.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.provider.AwsProvider.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-aws.provider.AwsProvider.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.provider.AwsProvider.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.provider.AwsProvider.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.provider.AwsProvider.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.provider.AwsProvider.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `ResetAccessKey` <a name="ResetAccessKey" id="@cdktn/provider-aws.provider.AwsProvider.resetAccessKey"></a>

```csharp
private void ResetAccessKey()
```

##### `ResetAlias` <a name="ResetAlias" id="@cdktn/provider-aws.provider.AwsProvider.resetAlias"></a>

```csharp
private void ResetAlias()
```

##### `ResetAllowedAccountIds` <a name="ResetAllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds"></a>

```csharp
private void ResetAllowedAccountIds()
```

##### `ResetAssumeRole` <a name="ResetAssumeRole" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole"></a>

```csharp
private void ResetAssumeRole()
```

##### `ResetAssumeRoleWithWebIdentity` <a name="ResetAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity"></a>

```csharp
private void ResetAssumeRoleWithWebIdentity()
```

##### `ResetCustomCaBundle` <a name="ResetCustomCaBundle" id="@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle"></a>

```csharp
private void ResetCustomCaBundle()
```

##### `ResetDefaultTags` <a name="ResetDefaultTags" id="@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags"></a>

```csharp
private void ResetDefaultTags()
```

##### `ResetEc2MetadataServiceEndpoint` <a name="ResetEc2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint"></a>

```csharp
private void ResetEc2MetadataServiceEndpoint()
```

##### `ResetEc2MetadataServiceEndpointMode` <a name="ResetEc2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode"></a>

```csharp
private void ResetEc2MetadataServiceEndpointMode()
```

##### `ResetEndpoints` <a name="ResetEndpoints" id="@cdktn/provider-aws.provider.AwsProvider.resetEndpoints"></a>

```csharp
private void ResetEndpoints()
```

##### `ResetForbiddenAccountIds` <a name="ResetForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds"></a>

```csharp
private void ResetForbiddenAccountIds()
```

##### `ResetHttpProxy` <a name="ResetHttpProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy"></a>

```csharp
private void ResetHttpProxy()
```

##### `ResetHttpsProxy` <a name="ResetHttpsProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy"></a>

```csharp
private void ResetHttpsProxy()
```

##### `ResetIgnoreTags` <a name="ResetIgnoreTags" id="@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags"></a>

```csharp
private void ResetIgnoreTags()
```

##### `ResetInsecure` <a name="ResetInsecure" id="@cdktn/provider-aws.provider.AwsProvider.resetInsecure"></a>

```csharp
private void ResetInsecure()
```

##### `ResetMaxRetries` <a name="ResetMaxRetries" id="@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries"></a>

```csharp
private void ResetMaxRetries()
```

##### `ResetNoProxy` <a name="ResetNoProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetNoProxy"></a>

```csharp
private void ResetNoProxy()
```

##### `ResetProfile` <a name="ResetProfile" id="@cdktn/provider-aws.provider.AwsProvider.resetProfile"></a>

```csharp
private void ResetProfile()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.provider.AwsProvider.resetRegion"></a>

```csharp
private void ResetRegion()
```

##### `ResetRetryMode` <a name="ResetRetryMode" id="@cdktn/provider-aws.provider.AwsProvider.resetRetryMode"></a>

```csharp
private void ResetRetryMode()
```

##### `ResetS3UsEast1RegionalEndpoint` <a name="ResetS3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint"></a>

```csharp
private void ResetS3UsEast1RegionalEndpoint()
```

##### `ResetS3UsePathStyle` <a name="ResetS3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle"></a>

```csharp
private void ResetS3UsePathStyle()
```

##### `ResetSecretKey` <a name="ResetSecretKey" id="@cdktn/provider-aws.provider.AwsProvider.resetSecretKey"></a>

```csharp
private void ResetSecretKey()
```

##### `ResetSharedConfigFiles` <a name="ResetSharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles"></a>

```csharp
private void ResetSharedConfigFiles()
```

##### `ResetSharedCredentialsFiles` <a name="ResetSharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles"></a>

```csharp
private void ResetSharedCredentialsFiles()
```

##### `ResetSkipCredentialsValidation` <a name="ResetSkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation"></a>

```csharp
private void ResetSkipCredentialsValidation()
```

##### `ResetSkipMetadataApiCheck` <a name="ResetSkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck"></a>

```csharp
private void ResetSkipMetadataApiCheck()
```

##### `ResetSkipRegionValidation` <a name="ResetSkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation"></a>

```csharp
private void ResetSkipRegionValidation()
```

##### `ResetSkipRequestingAccountId` <a name="ResetSkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId"></a>

```csharp
private void ResetSkipRequestingAccountId()
```

##### `ResetStsRegion` <a name="ResetStsRegion" id="@cdktn/provider-aws.provider.AwsProvider.resetStsRegion"></a>

```csharp
private void ResetStsRegion()
```

##### `ResetTagPolicyCompliance` <a name="ResetTagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance"></a>

```csharp
private void ResetTagPolicyCompliance()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-aws.provider.AwsProvider.resetToken"></a>

```csharp
private void ResetToken()
```

##### `ResetTokenBucketRateLimiterCapacity` <a name="ResetTokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity"></a>

```csharp
private void ResetTokenBucketRateLimiterCapacity()
```

##### `ResetUseDualstackEndpoint` <a name="ResetUseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint"></a>

```csharp
private void ResetUseDualstackEndpoint()
```

##### `ResetUseFipsEndpoint` <a name="ResetUseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint"></a>

```csharp
private void ResetUseFipsEndpoint()
```

##### `ResetUserAgent` <a name="ResetUserAgent" id="@cdktn/provider-aws.provider.AwsProvider.resetUserAgent"></a>

```csharp
private void ResetUserAgent()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider">IsTerraformProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Aws;

AwsProvider.IsConstruct(object X);
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Aws;

AwsProvider.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformProvider` <a name="IsTerraformProvider" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider"></a>

```csharp
using Io.Cdktn.Providers.Aws;

AwsProvider.IsTerraformProvider(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Aws;

AwsProvider.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the AwsProvider to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing AwsProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the AwsProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes">MetaAttributes</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource">TerraformProviderSource</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.alias">Alias</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.functions">Functions</a></code> | <code>Io.Cdktn.Providers.Aws.providerFunctions.AwsProviderFunctions</code> | Provider-defined functions of the aws provider. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput">AccessKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.aliasInput">AliasInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput">AllowedAccountIdsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput">AssumeRoleInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput">AssumeRoleWithWebIdentityInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput">CustomCaBundleInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput">DefaultTagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput">Ec2MetadataServiceEndpointInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput">Ec2MetadataServiceEndpointModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput">EndpointsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput">ForbiddenAccountIdsInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput">HttpProxyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput">HttpsProxyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput">IgnoreTagsInput</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecureInput">InsecureInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput">MaxRetriesInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput">NoProxyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profileInput">ProfileInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.regionInput">RegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput">RetryModeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput">S3UsEast1RegionalEndpointInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput">S3UsePathStyleInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput">SecretKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput">SharedConfigFilesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput">SharedCredentialsFilesInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput">SkipCredentialsValidationInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput">SkipMetadataApiCheckInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput">SkipRegionValidationInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput">SkipRequestingAccountIdInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput">StsRegionInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput">TagPolicyComplianceInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput">TokenBucketRateLimiterCapacityInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenInput">TokenInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput">UseDualstackEndpointInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput">UseFipsEndpointInput</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput">UserAgentInput</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKey">AccessKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds">AllowedAccountIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRole">AssumeRole</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity">AssumeRoleWithWebIdentity</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle">CustomCaBundle</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTags">DefaultTags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint">Ec2MetadataServiceEndpoint</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode">Ec2MetadataServiceEndpointMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpoints">Endpoints</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds">ForbiddenAccountIds</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxy">HttpProxy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy">HttpsProxy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags">IgnoreTags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecure">Insecure</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetries">MaxRetries</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxy">NoProxy</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profile">Profile</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.region">Region</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryMode">RetryMode</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint">S3UsEast1RegionalEndpoint</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle">S3UsePathStyle</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKey">SecretKey</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles">SharedConfigFiles</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles">SharedCredentialsFiles</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation">SkipCredentialsValidation</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck">SkipMetadataApiCheck</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation">SkipRegionValidation</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId">SkipRequestingAccountId</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegion">StsRegion</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance">TagPolicyCompliance</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.token">Token</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity">TokenBucketRateLimiterCapacity</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint">UseDualstackEndpoint</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint">UseFipsEndpoint</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgent">UserAgent</a></code> | <code>string[]</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.provider.AwsProvider.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.provider.AwsProvider.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `MetaAttributes`<sup>Required</sup> <a name="MetaAttributes" id="@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> MetaAttributes { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `TerraformProviderSource`<sup>Optional</sup> <a name="TerraformProviderSource" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource"></a>

```csharp
public string TerraformProviderSource { get; }
```

- *Type:* string

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-aws.provider.AwsProvider.property.alias"></a>

```csharp
public string Alias { get; }
```

- *Type:* string

---

##### `Functions`<sup>Required</sup> <a name="Functions" id="@cdktn/provider-aws.provider.AwsProvider.property.functions"></a>

```csharp
public AwsProviderFunctions Functions { get; }
```

- *Type:* Io.Cdktn.Providers.Aws.providerFunctions.AwsProviderFunctions

Provider-defined functions of the aws provider.

---

##### `AccessKeyInput`<sup>Optional</sup> <a name="AccessKeyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput"></a>

```csharp
public string AccessKeyInput { get; }
```

- *Type:* string

---

##### `AliasInput`<sup>Optional</sup> <a name="AliasInput" id="@cdktn/provider-aws.provider.AwsProvider.property.aliasInput"></a>

```csharp
public string AliasInput { get; }
```

- *Type:* string

---

##### `AllowedAccountIdsInput`<sup>Optional</sup> <a name="AllowedAccountIdsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput"></a>

```csharp
public string[] AllowedAccountIdsInput { get; }
```

- *Type:* string[]

---

##### `AssumeRoleInput`<sup>Optional</sup> <a name="AssumeRoleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput"></a>

```csharp
public IResolvable|AwsProviderAssumeRole[] AssumeRoleInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]

---

##### `AssumeRoleWithWebIdentityInput`<sup>Optional</sup> <a name="AssumeRoleWithWebIdentityInput" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput"></a>

```csharp
public IResolvable|AwsProviderAssumeRoleWithWebIdentity[] AssumeRoleWithWebIdentityInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]

---

##### `CustomCaBundleInput`<sup>Optional</sup> <a name="CustomCaBundleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput"></a>

```csharp
public string CustomCaBundleInput { get; }
```

- *Type:* string

---

##### `DefaultTagsInput`<sup>Optional</sup> <a name="DefaultTagsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput"></a>

```csharp
public IResolvable|AwsProviderDefaultTags[] DefaultTagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]

---

##### `Ec2MetadataServiceEndpointInput`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput"></a>

```csharp
public string Ec2MetadataServiceEndpointInput { get; }
```

- *Type:* string

---

##### `Ec2MetadataServiceEndpointModeInput`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointModeInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput"></a>

```csharp
public string Ec2MetadataServiceEndpointModeInput { get; }
```

- *Type:* string

---

##### `EndpointsInput`<sup>Optional</sup> <a name="EndpointsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput"></a>

```csharp
public IResolvable|AwsProviderEndpoints[] EndpointsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]

---

##### `ForbiddenAccountIdsInput`<sup>Optional</sup> <a name="ForbiddenAccountIdsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput"></a>

```csharp
public string[] ForbiddenAccountIdsInput { get; }
```

- *Type:* string[]

---

##### `HttpProxyInput`<sup>Optional</sup> <a name="HttpProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput"></a>

```csharp
public string HttpProxyInput { get; }
```

- *Type:* string

---

##### `HttpsProxyInput`<sup>Optional</sup> <a name="HttpsProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput"></a>

```csharp
public string HttpsProxyInput { get; }
```

- *Type:* string

---

##### `IgnoreTagsInput`<sup>Optional</sup> <a name="IgnoreTagsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput"></a>

```csharp
public IResolvable|AwsProviderIgnoreTags[] IgnoreTagsInput { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]

---

##### `InsecureInput`<sup>Optional</sup> <a name="InsecureInput" id="@cdktn/provider-aws.provider.AwsProvider.property.insecureInput"></a>

```csharp
public bool|IResolvable InsecureInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `MaxRetriesInput`<sup>Optional</sup> <a name="MaxRetriesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput"></a>

```csharp
public double MaxRetriesInput { get; }
```

- *Type:* double

---

##### `NoProxyInput`<sup>Optional</sup> <a name="NoProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput"></a>

```csharp
public string NoProxyInput { get; }
```

- *Type:* string

---

##### `ProfileInput`<sup>Optional</sup> <a name="ProfileInput" id="@cdktn/provider-aws.provider.AwsProvider.property.profileInput"></a>

```csharp
public string ProfileInput { get; }
```

- *Type:* string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.provider.AwsProvider.property.regionInput"></a>

```csharp
public string RegionInput { get; }
```

- *Type:* string

---

##### `RetryModeInput`<sup>Optional</sup> <a name="RetryModeInput" id="@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput"></a>

```csharp
public string RetryModeInput { get; }
```

- *Type:* string

---

##### `S3UsEast1RegionalEndpointInput`<sup>Optional</sup> <a name="S3UsEast1RegionalEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput"></a>

```csharp
public string S3UsEast1RegionalEndpointInput { get; }
```

- *Type:* string

---

##### `S3UsePathStyleInput`<sup>Optional</sup> <a name="S3UsePathStyleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput"></a>

```csharp
public bool|IResolvable S3UsePathStyleInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `SecretKeyInput`<sup>Optional</sup> <a name="SecretKeyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput"></a>

```csharp
public string SecretKeyInput { get; }
```

- *Type:* string

---

##### `SharedConfigFilesInput`<sup>Optional</sup> <a name="SharedConfigFilesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput"></a>

```csharp
public string[] SharedConfigFilesInput { get; }
```

- *Type:* string[]

---

##### `SharedCredentialsFilesInput`<sup>Optional</sup> <a name="SharedCredentialsFilesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput"></a>

```csharp
public string[] SharedCredentialsFilesInput { get; }
```

- *Type:* string[]

---

##### `SkipCredentialsValidationInput`<sup>Optional</sup> <a name="SkipCredentialsValidationInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput"></a>

```csharp
public bool|IResolvable SkipCredentialsValidationInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `SkipMetadataApiCheckInput`<sup>Optional</sup> <a name="SkipMetadataApiCheckInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput"></a>

```csharp
public string SkipMetadataApiCheckInput { get; }
```

- *Type:* string

---

##### `SkipRegionValidationInput`<sup>Optional</sup> <a name="SkipRegionValidationInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput"></a>

```csharp
public bool|IResolvable SkipRegionValidationInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `SkipRequestingAccountIdInput`<sup>Optional</sup> <a name="SkipRequestingAccountIdInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput"></a>

```csharp
public bool|IResolvable SkipRequestingAccountIdInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `StsRegionInput`<sup>Optional</sup> <a name="StsRegionInput" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput"></a>

```csharp
public string StsRegionInput { get; }
```

- *Type:* string

---

##### `TagPolicyComplianceInput`<sup>Optional</sup> <a name="TagPolicyComplianceInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput"></a>

```csharp
public string TagPolicyComplianceInput { get; }
```

- *Type:* string

---

##### `TokenBucketRateLimiterCapacityInput`<sup>Optional</sup> <a name="TokenBucketRateLimiterCapacityInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput"></a>

```csharp
public double TokenBucketRateLimiterCapacityInput { get; }
```

- *Type:* double

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenInput"></a>

```csharp
public string TokenInput { get; }
```

- *Type:* string

---

##### `UseDualstackEndpointInput`<sup>Optional</sup> <a name="UseDualstackEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput"></a>

```csharp
public bool|IResolvable UseDualstackEndpointInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UseFipsEndpointInput`<sup>Optional</sup> <a name="UseFipsEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput"></a>

```csharp
public bool|IResolvable UseFipsEndpointInput { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UserAgentInput`<sup>Optional</sup> <a name="UserAgentInput" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput"></a>

```csharp
public string[] UserAgentInput { get; }
```

- *Type:* string[]

---

##### `AccessKey`<sup>Optional</sup> <a name="AccessKey" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKey"></a>

```csharp
public string AccessKey { get; }
```

- *Type:* string

---

##### `AllowedAccountIds`<sup>Optional</sup> <a name="AllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds"></a>

```csharp
public string[] AllowedAccountIds { get; }
```

- *Type:* string[]

---

##### `AssumeRole`<sup>Optional</sup> <a name="AssumeRole" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRole"></a>

```csharp
public IResolvable|AwsProviderAssumeRole[] AssumeRole { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]

---

##### `AssumeRoleWithWebIdentity`<sup>Optional</sup> <a name="AssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity"></a>

```csharp
public IResolvable|AwsProviderAssumeRoleWithWebIdentity[] AssumeRoleWithWebIdentity { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]

---

##### `CustomCaBundle`<sup>Optional</sup> <a name="CustomCaBundle" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle"></a>

```csharp
public string CustomCaBundle { get; }
```

- *Type:* string

---

##### `DefaultTags`<sup>Optional</sup> <a name="DefaultTags" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTags"></a>

```csharp
public IResolvable|AwsProviderDefaultTags[] DefaultTags { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]

---

##### `Ec2MetadataServiceEndpoint`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint"></a>

```csharp
public string Ec2MetadataServiceEndpoint { get; }
```

- *Type:* string

---

##### `Ec2MetadataServiceEndpointMode`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode"></a>

```csharp
public string Ec2MetadataServiceEndpointMode { get; }
```

- *Type:* string

---

##### `Endpoints`<sup>Optional</sup> <a name="Endpoints" id="@cdktn/provider-aws.provider.AwsProvider.property.endpoints"></a>

```csharp
public IResolvable|AwsProviderEndpoints[] Endpoints { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]

---

##### `ForbiddenAccountIds`<sup>Optional</sup> <a name="ForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds"></a>

```csharp
public string[] ForbiddenAccountIds { get; }
```

- *Type:* string[]

---

##### `HttpProxy`<sup>Optional</sup> <a name="HttpProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxy"></a>

```csharp
public string HttpProxy { get; }
```

- *Type:* string

---

##### `HttpsProxy`<sup>Optional</sup> <a name="HttpsProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy"></a>

```csharp
public string HttpsProxy { get; }
```

- *Type:* string

---

##### `IgnoreTags`<sup>Optional</sup> <a name="IgnoreTags" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags"></a>

```csharp
public IResolvable|AwsProviderIgnoreTags[] IgnoreTags { get; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]

---

##### `Insecure`<sup>Optional</sup> <a name="Insecure" id="@cdktn/provider-aws.provider.AwsProvider.property.insecure"></a>

```csharp
public bool|IResolvable Insecure { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `MaxRetries`<sup>Optional</sup> <a name="MaxRetries" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetries"></a>

```csharp
public double MaxRetries { get; }
```

- *Type:* double

---

##### `NoProxy`<sup>Optional</sup> <a name="NoProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxy"></a>

```csharp
public string NoProxy { get; }
```

- *Type:* string

---

##### `Profile`<sup>Optional</sup> <a name="Profile" id="@cdktn/provider-aws.provider.AwsProvider.property.profile"></a>

```csharp
public string Profile { get; }
```

- *Type:* string

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.provider.AwsProvider.property.region"></a>

```csharp
public string Region { get; }
```

- *Type:* string

---

##### `RetryMode`<sup>Optional</sup> <a name="RetryMode" id="@cdktn/provider-aws.provider.AwsProvider.property.retryMode"></a>

```csharp
public string RetryMode { get; }
```

- *Type:* string

---

##### `S3UsEast1RegionalEndpoint`<sup>Optional</sup> <a name="S3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint"></a>

```csharp
public string S3UsEast1RegionalEndpoint { get; }
```

- *Type:* string

---

##### `S3UsePathStyle`<sup>Optional</sup> <a name="S3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle"></a>

```csharp
public bool|IResolvable S3UsePathStyle { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `SecretKey`<sup>Optional</sup> <a name="SecretKey" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKey"></a>

```csharp
public string SecretKey { get; }
```

- *Type:* string

---

##### `SharedConfigFiles`<sup>Optional</sup> <a name="SharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles"></a>

```csharp
public string[] SharedConfigFiles { get; }
```

- *Type:* string[]

---

##### `SharedCredentialsFiles`<sup>Optional</sup> <a name="SharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles"></a>

```csharp
public string[] SharedCredentialsFiles { get; }
```

- *Type:* string[]

---

##### `SkipCredentialsValidation`<sup>Optional</sup> <a name="SkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation"></a>

```csharp
public bool|IResolvable SkipCredentialsValidation { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `SkipMetadataApiCheck`<sup>Optional</sup> <a name="SkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck"></a>

```csharp
public string SkipMetadataApiCheck { get; }
```

- *Type:* string

---

##### `SkipRegionValidation`<sup>Optional</sup> <a name="SkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation"></a>

```csharp
public bool|IResolvable SkipRegionValidation { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `SkipRequestingAccountId`<sup>Optional</sup> <a name="SkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId"></a>

```csharp
public bool|IResolvable SkipRequestingAccountId { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `StsRegion`<sup>Optional</sup> <a name="StsRegion" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegion"></a>

```csharp
public string StsRegion { get; }
```

- *Type:* string

---

##### `TagPolicyCompliance`<sup>Optional</sup> <a name="TagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance"></a>

```csharp
public string TagPolicyCompliance { get; }
```

- *Type:* string

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-aws.provider.AwsProvider.property.token"></a>

```csharp
public string Token { get; }
```

- *Type:* string

---

##### `TokenBucketRateLimiterCapacity`<sup>Optional</sup> <a name="TokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity"></a>

```csharp
public double TokenBucketRateLimiterCapacity { get; }
```

- *Type:* double

---

##### `UseDualstackEndpoint`<sup>Optional</sup> <a name="UseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint"></a>

```csharp
public bool|IResolvable UseDualstackEndpoint { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UseFipsEndpoint`<sup>Optional</sup> <a name="UseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint"></a>

```csharp
public bool|IResolvable UseFipsEndpoint { get; }
```

- *Type:* bool|Io.Cdktn.IResolvable

---

##### `UserAgent`<sup>Optional</sup> <a name="UserAgent" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgent"></a>

```csharp
public string[] UserAgent { get; }
```

- *Type:* string[]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### AwsProviderAssumeRole <a name="AwsProviderAssumeRole" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProviderAssumeRole {
    string Duration = null,
    string ExternalId = null,
    string Policy = null,
    string[] PolicyArns = null,
    string RoleArn = null,
    string SessionName = null,
    string SourceIdentity = null,
    System.Collections.Generic.IDictionary<string, string> Tags = null,
    string[] TransitiveTagKeys = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration">Duration</a></code> | <code>string</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId">ExternalId</a></code> | <code>string</code> | A unique identifier that might be required when you assume a role in another account. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy">Policy</a></code> | <code>string</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns">PolicyArns</a></code> | <code>string[]</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn">RoleArn</a></code> | <code>string</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName">SessionName</a></code> | <code>string</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity">SourceIdentity</a></code> | <code>string</code> | Source identity specified by the principal assuming the role. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Assume role session tags. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys">TransitiveTagKeys</a></code> | <code>string[]</code> | Assume role session tag keys to pass to any subsequent sessions. |

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration"></a>

```csharp
public string Duration { get; set; }
```

- *Type:* string

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `ExternalId`<sup>Optional</sup> <a name="ExternalId" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId"></a>

```csharp
public string ExternalId { get; set; }
```

- *Type:* string

A unique identifier that might be required when you assume a role in another account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#external_id | AwsProvider#external_id}

---

##### `Policy`<sup>Optional</sup> <a name="Policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy"></a>

```csharp
public string Policy { get; set; }
```

- *Type:* string

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `PolicyArns`<sup>Optional</sup> <a name="PolicyArns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns"></a>

```csharp
public string[] PolicyArns { get; set; }
```

- *Type:* string[]

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `SessionName`<sup>Optional</sup> <a name="SessionName" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName"></a>

```csharp
public string SessionName { get; set; }
```

- *Type:* string

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `SourceIdentity`<sup>Optional</sup> <a name="SourceIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity"></a>

```csharp
public string SourceIdentity { get; set; }
```

- *Type:* string

Source identity specified by the principal assuming the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#source_identity | AwsProvider#source_identity}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Assume role session tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

##### `TransitiveTagKeys`<sup>Optional</sup> <a name="TransitiveTagKeys" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys"></a>

```csharp
public string[] TransitiveTagKeys { get; set; }
```

- *Type:* string[]

Assume role session tag keys to pass to any subsequent sessions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transitive_tag_keys | AwsProvider#transitive_tag_keys}

---

### AwsProviderAssumeRoleWithWebIdentity <a name="AwsProviderAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProviderAssumeRoleWithWebIdentity {
    string Duration = null,
    string Policy = null,
    string[] PolicyArns = null,
    string RoleArn = null,
    string SessionName = null,
    string WebIdentityToken = null,
    string WebIdentityTokenFile = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration">Duration</a></code> | <code>string</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy">Policy</a></code> | <code>string</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns">PolicyArns</a></code> | <code>string[]</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn">RoleArn</a></code> | <code>string</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName">SessionName</a></code> | <code>string</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken">WebIdentityToken</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token \| AwsProvider#web_identity_token}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile">WebIdentityTokenFile</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file \| AwsProvider#web_identity_token_file}. |

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration"></a>

```csharp
public string Duration { get; set; }
```

- *Type:* string

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `Policy`<sup>Optional</sup> <a name="Policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy"></a>

```csharp
public string Policy { get; set; }
```

- *Type:* string

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `PolicyArns`<sup>Optional</sup> <a name="PolicyArns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns"></a>

```csharp
public string[] PolicyArns { get; set; }
```

- *Type:* string[]

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn"></a>

```csharp
public string RoleArn { get; set; }
```

- *Type:* string

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `SessionName`<sup>Optional</sup> <a name="SessionName" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName"></a>

```csharp
public string SessionName { get; set; }
```

- *Type:* string

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `WebIdentityToken`<sup>Optional</sup> <a name="WebIdentityToken" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken"></a>

```csharp
public string WebIdentityToken { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token | AwsProvider#web_identity_token}.

---

##### `WebIdentityTokenFile`<sup>Optional</sup> <a name="WebIdentityTokenFile" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile"></a>

```csharp
public string WebIdentityTokenFile { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file | AwsProvider#web_identity_token_file}.

---

### AwsProviderConfig <a name="AwsProviderConfig" id="@cdktn/provider-aws.provider.AwsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProviderConfig {
    string AccessKey = null,
    string Alias = null,
    string[] AllowedAccountIds = null,
    IResolvable|AwsProviderAssumeRole[] AssumeRole = null,
    IResolvable|AwsProviderAssumeRoleWithWebIdentity[] AssumeRoleWithWebIdentity = null,
    string CustomCaBundle = null,
    IResolvable|AwsProviderDefaultTags[] DefaultTags = null,
    string Ec2MetadataServiceEndpoint = null,
    string Ec2MetadataServiceEndpointMode = null,
    IResolvable|AwsProviderEndpoints[] Endpoints = null,
    string[] ForbiddenAccountIds = null,
    string HttpProxy = null,
    string HttpsProxy = null,
    IResolvable|AwsProviderIgnoreTags[] IgnoreTags = null,
    bool|IResolvable Insecure = null,
    double MaxRetries = null,
    string NoProxy = null,
    string Profile = null,
    string Region = null,
    string RetryMode = null,
    string S3UsEast1RegionalEndpoint = null,
    bool|IResolvable S3UsePathStyle = null,
    string SecretKey = null,
    string[] SharedConfigFiles = null,
    string[] SharedCredentialsFiles = null,
    bool|IResolvable SkipCredentialsValidation = null,
    string SkipMetadataApiCheck = null,
    bool|IResolvable SkipRegionValidation = null,
    bool|IResolvable SkipRequestingAccountId = null,
    string StsRegion = null,
    string TagPolicyCompliance = null,
    string Token = null,
    double TokenBucketRateLimiterCapacity = null,
    bool|IResolvable UseDualstackEndpoint = null,
    bool|IResolvable UseFipsEndpoint = null,
    string[] UserAgent = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey">AccessKey</a></code> | <code>string</code> | The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.alias">Alias</a></code> | <code>string</code> | Alias name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds">AllowedAccountIds</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids \| AwsProvider#allowed_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole">AssumeRole</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]</code> | assume_role block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity">AssumeRoleWithWebIdentity</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]</code> | assume_role_with_web_identity block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle">CustomCaBundle</a></code> | <code>string</code> | File containing custom root and intermediate certificates. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags">DefaultTags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]</code> | default_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint">Ec2MetadataServiceEndpoint</a></code> | <code>string</code> | Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode">Ec2MetadataServiceEndpointMode</a></code> | <code>string</code> | Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints">Endpoints</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]</code> | endpoints block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds">ForbiddenAccountIds</a></code> | <code>string[]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids \| AwsProvider#forbidden_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy">HttpProxy</a></code> | <code>string</code> | URL of a proxy to use for HTTP requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy">HttpsProxy</a></code> | <code>string</code> | URL of a proxy to use for HTTPS requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags">IgnoreTags</a></code> | <code>Io.Cdktn.IResolvable\|<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]</code> | ignore_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure">Insecure</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries">MaxRetries</a></code> | <code>double</code> | The maximum number of times an AWS API request is being executed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy">NoProxy</a></code> | <code>string</code> | Comma-separated list of hosts that should not use HTTP or HTTPS proxies. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.profile">Profile</a></code> | <code>string</code> | The profile for API operations. If not set, the default profile created with `aws configure` will be used. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.region">Region</a></code> | <code>string</code> | The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode">RetryMode</a></code> | <code>string</code> | Specifies how retries are attempted. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint">S3UsEast1RegionalEndpoint</a></code> | <code>string</code> | Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle">S3UsePathStyle</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey">SecretKey</a></code> | <code>string</code> | The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles">SharedConfigFiles</a></code> | <code>string[]</code> | List of paths to shared config files. If not set, defaults to [~/.aws/config]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles">SharedCredentialsFiles</a></code> | <code>string[]</code> | List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation">SkipCredentialsValidation</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck">SkipMetadataApiCheck</a></code> | <code>string</code> | Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation">SkipRegionValidation</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Skip static validation of region name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId">SkipRequestingAccountId</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion">StsRegion</a></code> | <code>string</code> | The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance">TagPolicyCompliance</a></code> | <code>string</code> | The severity with which to enforce organizational tagging policies on resources managed by this provider instance. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.token">Token</a></code> | <code>string</code> | session token. A session token is only required if you are using temporary security credentials. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity">TokenBucketRateLimiterCapacity</a></code> | <code>double</code> | The capacity of the AWS SDK's token bucket rate limiter. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint">UseDualstackEndpoint</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Resolve an endpoint with DualStack capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint">UseFipsEndpoint</a></code> | <code>bool\|Io.Cdktn.IResolvable</code> | Resolve an endpoint with FIPS capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent">UserAgent</a></code> | <code>string[]</code> | Product details to append to the User-Agent string sent in all AWS API calls. |

---

##### `AccessKey`<sup>Optional</sup> <a name="AccessKey" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey"></a>

```csharp
public string AccessKey { get; set; }
```

- *Type:* string

The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#access_key | AwsProvider#access_key}

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.alias"></a>

```csharp
public string Alias { get; set; }
```

- *Type:* string

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#alias | AwsProvider#alias}

---

##### `AllowedAccountIds`<sup>Optional</sup> <a name="AllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds"></a>

```csharp
public string[] AllowedAccountIds { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids | AwsProvider#allowed_account_ids}.

---

##### `AssumeRole`<sup>Optional</sup> <a name="AssumeRole" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole"></a>

```csharp
public IResolvable|AwsProviderAssumeRole[] AssumeRole { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>[]

assume_role block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role | AwsProvider#assume_role}

---

##### `AssumeRoleWithWebIdentity`<sup>Optional</sup> <a name="AssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity"></a>

```csharp
public IResolvable|AwsProviderAssumeRoleWithWebIdentity[] AssumeRoleWithWebIdentity { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>[]

assume_role_with_web_identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role_with_web_identity | AwsProvider#assume_role_with_web_identity}

---

##### `CustomCaBundle`<sup>Optional</sup> <a name="CustomCaBundle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle"></a>

```csharp
public string CustomCaBundle { get; set; }
```

- *Type:* string

File containing custom root and intermediate certificates.

Can also be configured using the `AWS_CA_BUNDLE` environment variable. (Setting `ca_bundle` in the shared config file is not supported.)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#custom_ca_bundle | AwsProvider#custom_ca_bundle}

---

##### `DefaultTags`<sup>Optional</sup> <a name="DefaultTags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags"></a>

```csharp
public IResolvable|AwsProviderDefaultTags[] DefaultTags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>[]

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#default_tags | AwsProvider#default_tags}

---

##### `Ec2MetadataServiceEndpoint`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint"></a>

```csharp
public string Ec2MetadataServiceEndpoint { get; set; }
```

- *Type:* string

Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint | AwsProvider#ec2_metadata_service_endpoint}

---

##### `Ec2MetadataServiceEndpointMode`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode"></a>

```csharp
public string Ec2MetadataServiceEndpointMode { get; set; }
```

- *Type:* string

Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint_mode | AwsProvider#ec2_metadata_service_endpoint_mode}

---

##### `Endpoints`<sup>Optional</sup> <a name="Endpoints" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints"></a>

```csharp
public IResolvable|AwsProviderEndpoints[] Endpoints { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>[]

endpoints block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#endpoints | AwsProvider#endpoints}

---

##### `ForbiddenAccountIds`<sup>Optional</sup> <a name="ForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds"></a>

```csharp
public string[] ForbiddenAccountIds { get; set; }
```

- *Type:* string[]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids | AwsProvider#forbidden_account_ids}.

---

##### `HttpProxy`<sup>Optional</sup> <a name="HttpProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy"></a>

```csharp
public string HttpProxy { get; set; }
```

- *Type:* string

URL of a proxy to use for HTTP requests when accessing the AWS API.

Can also be set using the `HTTP_PROXY` or `http_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#http_proxy | AwsProvider#http_proxy}

---

##### `HttpsProxy`<sup>Optional</sup> <a name="HttpsProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy"></a>

```csharp
public string HttpsProxy { get; set; }
```

- *Type:* string

URL of a proxy to use for HTTPS requests when accessing the AWS API.

Can also be set using the `HTTPS_PROXY` or `https_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#https_proxy | AwsProvider#https_proxy}

---

##### `IgnoreTags`<sup>Optional</sup> <a name="IgnoreTags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags"></a>

```csharp
public IResolvable|AwsProviderIgnoreTags[] IgnoreTags { get; set; }
```

- *Type:* Io.Cdktn.IResolvable|<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>[]

ignore_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ignore_tags | AwsProvider#ignore_tags}

---

##### `Insecure`<sup>Optional</sup> <a name="Insecure" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure"></a>

```csharp
public bool|IResolvable Insecure { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#insecure | AwsProvider#insecure}

---

##### `MaxRetries`<sup>Optional</sup> <a name="MaxRetries" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries"></a>

```csharp
public double MaxRetries { get; set; }
```

- *Type:* double

The maximum number of times an AWS API request is being executed.

If the API request still fails, an error is
thrown.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#max_retries | AwsProvider#max_retries}

---

##### `NoProxy`<sup>Optional</sup> <a name="NoProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy"></a>

```csharp
public string NoProxy { get; set; }
```

- *Type:* string

Comma-separated list of hosts that should not use HTTP or HTTPS proxies.

Can also be set using the `NO_PROXY` or `no_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#no_proxy | AwsProvider#no_proxy}

---

##### `Profile`<sup>Optional</sup> <a name="Profile" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.profile"></a>

```csharp
public string Profile { get; set; }
```

- *Type:* string

The profile for API operations. If not set, the default profile created with `aws configure` will be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#profile | AwsProvider#profile}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.region"></a>

```csharp
public string Region { get; set; }
```

- *Type:* string

The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#region | AwsProvider#region}

---

##### `RetryMode`<sup>Optional</sup> <a name="RetryMode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode"></a>

```csharp
public string RetryMode { get; set; }
```

- *Type:* string

Specifies how retries are attempted.

Valid values are `standard` and `adaptive`. Can also be configured using the `AWS_RETRY_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#retry_mode | AwsProvider#retry_mode}

---

##### `S3UsEast1RegionalEndpoint`<sup>Optional</sup> <a name="S3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint"></a>

```csharp
public string S3UsEast1RegionalEndpoint { get; set; }
```

- *Type:* string

Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint.

Valid values are `legacy` or `regional`. Can also be configured using the `AWS_S3_US_EAST_1_REGIONAL_ENDPOINT` environment variable or the `s3_us_east_1_regional_endpoint` shared config file parameter

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_us_east_1_regional_endpoint | AwsProvider#s3_us_east_1_regional_endpoint}

---

##### `S3UsePathStyle`<sup>Optional</sup> <a name="S3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle"></a>

```csharp
public bool|IResolvable S3UsePathStyle { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_use_path_style | AwsProvider#s3_use_path_style}

---

##### `SecretKey`<sup>Optional</sup> <a name="SecretKey" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey"></a>

```csharp
public string SecretKey { get; set; }
```

- *Type:* string

The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secret_key | AwsProvider#secret_key}

---

##### `SharedConfigFiles`<sup>Optional</sup> <a name="SharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles"></a>

```csharp
public string[] SharedConfigFiles { get; set; }
```

- *Type:* string[]

List of paths to shared config files. If not set, defaults to [~/.aws/config].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_config_files | AwsProvider#shared_config_files}

---

##### `SharedCredentialsFiles`<sup>Optional</sup> <a name="SharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles"></a>

```csharp
public string[] SharedCredentialsFiles { get; set; }
```

- *Type:* string[]

List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_credentials_files | AwsProvider#shared_credentials_files}

---

##### `SkipCredentialsValidation`<sup>Optional</sup> <a name="SkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation"></a>

```csharp
public bool|IResolvable SkipCredentialsValidation { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_credentials_validation | AwsProvider#skip_credentials_validation}

---

##### `SkipMetadataApiCheck`<sup>Optional</sup> <a name="SkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck"></a>

```csharp
public string SkipMetadataApiCheck { get; set; }
```

- *Type:* string

Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_metadata_api_check | AwsProvider#skip_metadata_api_check}

---

##### `SkipRegionValidation`<sup>Optional</sup> <a name="SkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation"></a>

```csharp
public bool|IResolvable SkipRegionValidation { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Skip static validation of region name.

Used by users of alternative AWS-like APIs or users w/ access to regions that are not public (yet).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_region_validation | AwsProvider#skip_region_validation}

---

##### `SkipRequestingAccountId`<sup>Optional</sup> <a name="SkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId"></a>

```csharp
public bool|IResolvable SkipRequestingAccountId { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_requesting_account_id | AwsProvider#skip_requesting_account_id}

---

##### `StsRegion`<sup>Optional</sup> <a name="StsRegion" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion"></a>

```csharp
public string StsRegion { get; set; }
```

- *Type:* string

The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts_region | AwsProvider#sts_region}

---

##### `TagPolicyCompliance`<sup>Optional</sup> <a name="TagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance"></a>

```csharp
public string TagPolicyCompliance { get; set; }
```

- *Type:* string

The severity with which to enforce organizational tagging policies on resources managed by this provider instance.

At this time this only includes compliance with required tag keys by resource type. Valid values are "error", "warning", and "disabled". When unset or "disabled", tag policy compliance will not be enforced by the provider. Can also be configured with the TF_AWS_TAG_POLICY_COMPLIANCE environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tag_policy_compliance | AwsProvider#tag_policy_compliance}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.token"></a>

```csharp
public string Token { get; set; }
```

- *Type:* string

session token. A session token is only required if you are using temporary security credentials.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token | AwsProvider#token}

---

##### `TokenBucketRateLimiterCapacity`<sup>Optional</sup> <a name="TokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity"></a>

```csharp
public double TokenBucketRateLimiterCapacity { get; set; }
```

- *Type:* double

The capacity of the AWS SDK's token bucket rate limiter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token_bucket_rate_limiter_capacity | AwsProvider#token_bucket_rate_limiter_capacity}

---

##### `UseDualstackEndpoint`<sup>Optional</sup> <a name="UseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint"></a>

```csharp
public bool|IResolvable UseDualstackEndpoint { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Resolve an endpoint with DualStack capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_dualstack_endpoint | AwsProvider#use_dualstack_endpoint}

---

##### `UseFipsEndpoint`<sup>Optional</sup> <a name="UseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint"></a>

```csharp
public bool|IResolvable UseFipsEndpoint { get; set; }
```

- *Type:* bool|Io.Cdktn.IResolvable

Resolve an endpoint with FIPS capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_fips_endpoint | AwsProvider#use_fips_endpoint}

---

##### `UserAgent`<sup>Optional</sup> <a name="UserAgent" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent"></a>

```csharp
public string[] UserAgent { get; set; }
```

- *Type:* string[]

Product details to append to the User-Agent string sent in all AWS API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#user_agent | AwsProvider#user_agent}

---

### AwsProviderDefaultTags <a name="AwsProviderDefaultTags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProviderDefaultTags {
    System.Collections.Generic.IDictionary<string, string> Tags = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags">Tags</a></code> | <code>System.Collections.Generic.IDictionary<string, string></code> | Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`. |

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags"></a>

```csharp
public System.Collections.Generic.IDictionary<string, string> Tags { get; set; }
```

- *Type:* System.Collections.Generic.IDictionary<string, string>

Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

### AwsProviderEndpoints <a name="AwsProviderEndpoints" id="@cdktn/provider-aws.provider.AwsProviderEndpoints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProviderEndpoints {
    string Accessanalyzer = null,
    string Account = null,
    string Accountaccess = null,
    string Acm = null,
    string Acmpca = null,
    string Agentregistry = null,
    string Amg = null,
    string Amp = null,
    string Amplify = null,
    string Apigateway = null,
    string Apigatewayv2 = null,
    string Appautoscaling = null,
    string Appconfig = null,
    string Appfabric = null,
    string Appflow = null,
    string Appintegrations = null,
    string Appintegrationsservice = null,
    string Applicationautoscaling = null,
    string Applicationinsights = null,
    string Applicationsignals = null,
    string Appmesh = null,
    string Appregistry = null,
    string Apprunner = null,
    string Appstream = null,
    string Appsync = null,
    string Arcregionswitch = null,
    string Arczonalshift = null,
    string Athena = null,
    string Auditmanager = null,
    string Autoscaling = null,
    string Autoscalingplans = null,
    string Backup = null,
    string Batch = null,
    string Bcmdataexports = null,
    string Beanstalk = null,
    string Bedrock = null,
    string Bedrockagent = null,
    string Bedrockagentcore = null,
    string Bedrockdataautomation = null,
    string Bedrockruntime = null,
    string Billing = null,
    string Budgets = null,
    string Ce = null,
    string Chatbot = null,
    string Chime = null,
    string Chimesdkmediapipelines = null,
    string Chimesdkvoice = null,
    string Cleanrooms = null,
    string Cloud9 = null,
    string Cloudcontrol = null,
    string Cloudcontrolapi = null,
    string Cloudformation = null,
    string Cloudfront = null,
    string Cloudfrontkeyvaluestore = null,
    string Cloudhsm = null,
    string Cloudhsmv2 = null,
    string Cloudsearch = null,
    string Cloudtrail = null,
    string Cloudwatch = null,
    string Cloudwatchevents = null,
    string Cloudwatchevidently = null,
    string Cloudwatchlog = null,
    string Cloudwatchlogs = null,
    string Cloudwatchobservabilityaccessmanager = null,
    string Cloudwatchomni = null,
    string Cloudwatchrum = null,
    string Codeartifact = null,
    string Codebuild = null,
    string Codecatalyst = null,
    string Codecommit = null,
    string Codeconnections = null,
    string Codedeploy = null,
    string Codeguruprofiler = null,
    string Codegurureviewer = null,
    string Codepipeline = null,
    string Codestarconnections = null,
    string Codestarnotifications = null,
    string Cognitoidentity = null,
    string Cognitoidentityprovider = null,
    string Cognitoidp = null,
    string Comprehend = null,
    string Computeoptimizer = null,
    string Config = null,
    string Configservice = null,
    string Connect = null,
    string Connectcases = null,
    string Continuum = null,
    string Controltower = null,
    string Costandusagereportservice = null,
    string Costexplorer = null,
    string Costoptimizationhub = null,
    string Cur = null,
    string Customerprofiles = null,
    string Databasemigration = null,
    string Databasemigrationservice = null,
    string Databrew = null,
    string Dataexchange = null,
    string Datapipeline = null,
    string Datasync = null,
    string Datazone = null,
    string Dax = null,
    string Deploy = null,
    string Detective = null,
    string Devicefarm = null,
    string Devopsagent = null,
    string Devopsguru = null,
    string Directconnect = null,
    string Directoryservice = null,
    string Directoryservicedata = null,
    string Dlm = null,
    string Dms = null,
    string Docdb = null,
    string Docdbelastic = null,
    string Drs = null,
    string Ds = null,
    string Dsql = null,
    string Dynamodb = null,
    string Ec2 = null,
    string Ecr = null,
    string Ecrpublic = null,
    string Ecs = null,
    string Efs = null,
    string Eks = null,
    string Elasticache = null,
    string Elasticbeanstalk = null,
    string Elasticloadbalancing = null,
    string Elasticloadbalancingv2 = null,
    string Elasticsearch = null,
    string Elasticsearchservice = null,
    string Elastictranscoder = null,
    string Elb = null,
    string Elbv2 = null,
    string Emr = null,
    string Emrcontainers = null,
    string Emrserverless = null,
    string Es = null,
    string Eventbridge = null,
    string Eventbridgev2 = null,
    string Events = null,
    string Evidently = null,
    string Evs = null,
    string Finspace = null,
    string Firehose = null,
    string Fis = null,
    string Fms = null,
    string Fsx = null,
    string Gamelift = null,
    string Glacier = null,
    string Globalaccelerator = null,
    string Glue = null,
    string Gluedatabrew = null,
    string Grafana = null,
    string Greengrass = null,
    string Groundstation = null,
    string Guardduty = null,
    string Healthlake = null,
    string Iam = null,
    string Identitystore = null,
    string Imagebuilder = null,
    string Inspector = null,
    string Inspector2 = null,
    string Inspectorv2 = null,
    string Interconnect = null,
    string Internetmonitor = null,
    string Invoicing = null,
    string Iot = null,
    string Ivs = null,
    string Ivschat = null,
    string Kafka = null,
    string Kafkaconnect = null,
    string Kendra = null,
    string Keyspaces = null,
    string Kinesis = null,
    string Kinesisanalytics = null,
    string Kinesisanalyticsv2 = null,
    string Kinesisvideo = null,
    string Kms = null,
    string Lakeformation = null,
    string Lambda = null,
    string Lambdacore = null,
    string Lambdamicrovms = null,
    string Lambdaweb = null,
    string Launchwizard = null,
    string Lex = null,
    string Lexmodelbuilding = null,
    string Lexmodelbuildingservice = null,
    string Lexmodels = null,
    string Lexmodelsv2 = null,
    string Lexv2Models = null,
    string Licensemanager = null,
    string Lightsail = null,
    string Location = null,
    string Locationservice = null,
    string Logs = null,
    string M2 = null,
    string Macie2 = null,
    string Mailmanager = null,
    string Managedgrafana = null,
    string Mediaconnect = null,
    string Mediaconvert = null,
    string Medialive = null,
    string Mediapackage = null,
    string Mediapackagev2 = null,
    string Mediapackagevod = null,
    string Mediastore = null,
    string Memorydb = null,
    string Mgn = null,
    string Mpa = null,
    string Mq = null,
    string Msk = null,
    string Mwaa = null,
    string Mwaaserverless = null,
    string Neptune = null,
    string Neptunegraph = null,
    string Networkfirewall = null,
    string Networkflowmonitor = null,
    string Networkmanager = null,
    string Networkmonitor = null,
    string Networksecuritymanager = null,
    string Notifications = null,
    string Notificationscontacts = null,
    string Oam = null,
    string Observabilityadmin = null,
    string Odb = null,
    string Opensearch = null,
    string Opensearchingestion = null,
    string Opensearchserverless = null,
    string Opensearchservice = null,
    string Organizations = null,
    string Osis = null,
    string Outposts = null,
    string Paymentcryptography = null,
    string Pcaconnectorad = null,
    string Pcs = null,
    string Pinpoint = null,
    string Pinpointsmsvoicev2 = null,
    string Pipes = null,
    string Polly = null,
    string Pricing = null,
    string Pricingplanmanager = null,
    string Prometheus = null,
    string Prometheusservice = null,
    string Qbusiness = null,
    string Qldb = null,
    string Quicksight = null,
    string Ram = null,
    string Rbin = null,
    string Rds = null,
    string Rdsdata = null,
    string Rdsdataservice = null,
    string Recyclebin = null,
    string Redshift = null,
    string Redshiftdata = null,
    string Redshiftdataapiservice = null,
    string Redshiftserverless = null,
    string Rekognition = null,
    string Resiliencehub = null,
    string Resiliencehubv2 = null,
    string Resourceexplorer2 = null,
    string Resourcegroups = null,
    string Resourcegroupstagging = null,
    string Resourcegroupstaggingapi = null,
    string Rolesanywhere = null,
    string Route53 = null,
    string Route53Domains = null,
    string Route53Profiles = null,
    string Route53Recoverycontrolconfig = null,
    string Route53Recoveryreadiness = null,
    string Route53Resolver = null,
    string Rum = null,
    string S3 = null,
    string S3Api = null,
    string S3Control = null,
    string S3Files = null,
    string S3Outposts = null,
    string S3Tables = null,
    string S3Vectors = null,
    string Sagemaker = null,
    string Savingsplans = null,
    string Scheduler = null,
    string Schemas = null,
    string Secretsmanager = null,
    string Securityhub = null,
    string Securityir = null,
    string Securitylake = null,
    string Serverlessapplicationrepository = null,
    string Serverlessapprepo = null,
    string Serverlessrepo = null,
    string Servicecatalog = null,
    string Servicecatalogappregistry = null,
    string Servicediscovery = null,
    string Servicequotas = null,
    string Ses = null,
    string Sesv2 = null,
    string Sfn = null,
    string Shield = null,
    string Signer = null,
    string Sns = null,
    string Sqs = null,
    string Ssm = null,
    string Ssmcontacts = null,
    string Ssmincidents = null,
    string Ssmquicksetup = null,
    string Ssmsap = null,
    string Sso = null,
    string Ssoadmin = null,
    string Stepfunctions = null,
    string Storagegateway = null,
    string Sts = null,
    string Swf = null,
    string Synthetics = null,
    string Taxsettings = null,
    string Timestreaminfluxdb = null,
    string Timestreamquery = null,
    string Timestreamwrite = null,
    string Transcribe = null,
    string Transcribeservice = null,
    string Transfer = null,
    string Uxc = null,
    string Verifiedpermissions = null,
    string Vpclattice = null,
    string Waf = null,
    string Wafregional = null,
    string Wafv2 = null,
    string Wellarchitected = null,
    string Workmail = null,
    string Workspaces = null,
    string Workspacesweb = null,
    string Xray = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer">Accessanalyzer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account">Account</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess">Accountaccess</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm">Acm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca">Acmpca</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry">Agentregistry</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg">Amg</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp">Amp</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify">Amplify</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway">Apigateway</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2">Apigatewayv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling">Appautoscaling</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig">Appconfig</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric">Appfabric</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow">Appflow</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations">Appintegrations</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice">Appintegrationsservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling">Applicationautoscaling</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights">Applicationinsights</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals">Applicationsignals</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh">Appmesh</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry">Appregistry</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner">Apprunner</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream">Appstream</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync">Appsync</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch">Arcregionswitch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift">Arczonalshift</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena">Athena</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager">Auditmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling">Autoscaling</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans">Autoscalingplans</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup">Backup</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch">Batch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports">Bcmdataexports</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk">Beanstalk</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock">Bedrock</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent">Bedrockagent</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore">Bedrockagentcore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation">Bedrockdataautomation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime">Bedrockruntime</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing">Billing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets">Budgets</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce">Ce</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot">Chatbot</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime">Chime</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines">Chimesdkmediapipelines</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice">Chimesdkvoice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms">Cleanrooms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9">Cloud9</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol">Cloudcontrol</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi">Cloudcontrolapi</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation">Cloudformation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront">Cloudfront</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore">Cloudfrontkeyvaluestore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm">Cloudhsm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2">Cloudhsmv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch">Cloudsearch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail">Cloudtrail</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch">Cloudwatch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents">Cloudwatchevents</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently">Cloudwatchevidently</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog">Cloudwatchlog</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs">Cloudwatchlogs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager">Cloudwatchobservabilityaccessmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni">Cloudwatchomni</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum">Cloudwatchrum</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact">Codeartifact</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild">Codebuild</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst">Codecatalyst</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit">Codecommit</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections">Codeconnections</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy">Codedeploy</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler">Codeguruprofiler</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer">Codegurureviewer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline">Codepipeline</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections">Codestarconnections</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications">Codestarnotifications</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity">Cognitoidentity</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider">Cognitoidentityprovider</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp">Cognitoidp</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend">Comprehend</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer">Computeoptimizer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config">Config</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice">Configservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect">Connect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases">Connectcases</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum">Continuum</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower">Controltower</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice">Costandusagereportservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer">Costexplorer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub">Costoptimizationhub</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur">Cur</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles">Customerprofiles</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration">Databasemigration</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice">Databasemigrationservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew">Databrew</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange">Dataexchange</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline">Datapipeline</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync">Datasync</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone">Datazone</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax">Dax</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy">Deploy</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective">Detective</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm">Devicefarm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent">Devopsagent</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru">Devopsguru</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect">Directconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice">Directoryservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata">Directoryservicedata</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm">Dlm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms">Dms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb">Docdb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic">Docdbelastic</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs">Drs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds">Ds</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql">Dsql</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb">Dynamodb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2">Ec2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr">Ecr</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic">Ecrpublic</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs">Ecs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs">Efs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks">Eks</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache">Elasticache</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk">Elasticbeanstalk</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing">Elasticloadbalancing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2">Elasticloadbalancingv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch">Elasticsearch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice">Elasticsearchservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder">Elastictranscoder</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb">Elb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2">Elbv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr">Emr</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers">Emrcontainers</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless">Emrserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es">Es</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge">Eventbridge</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2">Eventbridgev2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events">Events</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently">Evidently</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs">Evs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace">Finspace</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose">Firehose</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis">Fis</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms">Fms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx">Fsx</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift">Gamelift</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier">Glacier</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator">Globalaccelerator</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue">Glue</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew">Gluedatabrew</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana">Grafana</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass">Greengrass</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation">Groundstation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty">Guardduty</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake">Healthlake</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam">Iam</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore">Identitystore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder">Imagebuilder</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector">Inspector</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2">Inspector2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2">Inspectorv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect">Interconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor">Internetmonitor</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing">Invoicing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot">Iot</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs">Ivs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat">Ivschat</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka">Kafka</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect">Kafkaconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra">Kendra</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces">Keyspaces</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis">Kinesis</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics">Kinesisanalytics</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2">Kinesisanalyticsv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo">Kinesisvideo</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms">Kms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation">Lakeformation</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda">Lambda</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore">Lambdacore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms">Lambdamicrovms</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb">Lambdaweb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard">Launchwizard</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex">Lex</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding">Lexmodelbuilding</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice">Lexmodelbuildingservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels">Lexmodels</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2">Lexmodelsv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models">Lexv2Models</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager">Licensemanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail">Lightsail</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location">Location</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice">Locationservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs">Logs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2">M2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2">Macie2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager">Mailmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana">Managedgrafana</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect">Mediaconnect</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert">Mediaconvert</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive">Medialive</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage">Mediapackage</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2">Mediapackagev2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod">Mediapackagevod</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore">Mediastore</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb">Memorydb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn">Mgn</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa">Mpa</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq">Mq</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk">Msk</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa">Mwaa</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless">Mwaaserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune">Neptune</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph">Neptunegraph</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall">Networkfirewall</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor">Networkflowmonitor</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager">Networkmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor">Networkmonitor</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager">Networksecuritymanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications">Notifications</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts">Notificationscontacts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam">Oam</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin">Observabilityadmin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb">Odb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch">Opensearch</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion">Opensearchingestion</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless">Opensearchserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice">Opensearchservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations">Organizations</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis">Osis</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts">Outposts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography">Paymentcryptography</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad">Pcaconnectorad</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs">Pcs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint">Pinpoint</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2">Pinpointsmsvoicev2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes">Pipes</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly">Polly</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing">Pricing</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager">Pricingplanmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus">Prometheus</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice">Prometheusservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness">Qbusiness</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb">Qldb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight">Quicksight</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram">Ram</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin">Rbin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds">Rds</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata">Rdsdata</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice">Rdsdataservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin">Recyclebin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift">Redshift</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata">Redshiftdata</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice">Redshiftdataapiservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless">Redshiftserverless</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition">Rekognition</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub">Resiliencehub</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2">Resiliencehubv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2">Resourceexplorer2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups">Resourcegroups</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging">Resourcegroupstagging</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi">Resourcegroupstaggingapi</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere">Rolesanywhere</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53">Route53</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains">Route53Domains</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles">Route53Profiles</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig">Route53Recoverycontrolconfig</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness">Route53Recoveryreadiness</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver">Route53Resolver</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum">Rum</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3">S3</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api">S3Api</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control">S3Control</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files">S3Files</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts">S3Outposts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables">S3Tables</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors">S3Vectors</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker">Sagemaker</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans">Savingsplans</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler">Scheduler</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas">Schemas</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager">Secretsmanager</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub">Securityhub</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir">Securityir</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake">Securitylake</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository">Serverlessapplicationrepository</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo">Serverlessapprepo</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo">Serverlessrepo</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog">Servicecatalog</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry">Servicecatalogappregistry</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery">Servicediscovery</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas">Servicequotas</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses">Ses</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2">Sesv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn">Sfn</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield">Shield</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer">Signer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns">Sns</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs">Sqs</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm">Ssm</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts">Ssmcontacts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents">Ssmincidents</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup">Ssmquicksetup</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap">Ssmsap</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso">Sso</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin">Ssoadmin</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions">Stepfunctions</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway">Storagegateway</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts">Sts</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf">Swf</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics">Synthetics</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings">Taxsettings</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb">Timestreaminfluxdb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery">Timestreamquery</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite">Timestreamwrite</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe">Transcribe</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice">Transcribeservice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer">Transfer</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc">Uxc</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions">Verifiedpermissions</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice">Vpclattice</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf">Waf</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional">Wafregional</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2">Wafv2</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected">Wellarchitected</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail">Workmail</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces">Workspaces</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb">Workspacesweb</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray">Xray</a></code> | <code>string</code> | Use this to override the default service endpoint URL. |

---

##### `Accessanalyzer`<sup>Optional</sup> <a name="Accessanalyzer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer"></a>

```csharp
public string Accessanalyzer { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accessanalyzer | AwsProvider#accessanalyzer}

---

##### `Account`<sup>Optional</sup> <a name="Account" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account"></a>

```csharp
public string Account { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#account | AwsProvider#account}

---

##### `Accountaccess`<sup>Optional</sup> <a name="Accountaccess" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess"></a>

```csharp
public string Accountaccess { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accountaccess | AwsProvider#accountaccess}

---

##### `Acm`<sup>Optional</sup> <a name="Acm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm"></a>

```csharp
public string Acm { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acm | AwsProvider#acm}

---

##### `Acmpca`<sup>Optional</sup> <a name="Acmpca" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca"></a>

```csharp
public string Acmpca { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acmpca | AwsProvider#acmpca}

---

##### `Agentregistry`<sup>Optional</sup> <a name="Agentregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry"></a>

```csharp
public string Agentregistry { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#agentregistry | AwsProvider#agentregistry}

---

##### `Amg`<sup>Optional</sup> <a name="Amg" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg"></a>

```csharp
public string Amg { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amg | AwsProvider#amg}

---

##### `Amp`<sup>Optional</sup> <a name="Amp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp"></a>

```csharp
public string Amp { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amp | AwsProvider#amp}

---

##### `Amplify`<sup>Optional</sup> <a name="Amplify" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify"></a>

```csharp
public string Amplify { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amplify | AwsProvider#amplify}

---

##### `Apigateway`<sup>Optional</sup> <a name="Apigateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway"></a>

```csharp
public string Apigateway { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigateway | AwsProvider#apigateway}

---

##### `Apigatewayv2`<sup>Optional</sup> <a name="Apigatewayv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2"></a>

```csharp
public string Apigatewayv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigatewayv2 | AwsProvider#apigatewayv2}

---

##### `Appautoscaling`<sup>Optional</sup> <a name="Appautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling"></a>

```csharp
public string Appautoscaling { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appautoscaling | AwsProvider#appautoscaling}

---

##### `Appconfig`<sup>Optional</sup> <a name="Appconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig"></a>

```csharp
public string Appconfig { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appconfig | AwsProvider#appconfig}

---

##### `Appfabric`<sup>Optional</sup> <a name="Appfabric" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric"></a>

```csharp
public string Appfabric { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appfabric | AwsProvider#appfabric}

---

##### `Appflow`<sup>Optional</sup> <a name="Appflow" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow"></a>

```csharp
public string Appflow { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appflow | AwsProvider#appflow}

---

##### `Appintegrations`<sup>Optional</sup> <a name="Appintegrations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations"></a>

```csharp
public string Appintegrations { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrations | AwsProvider#appintegrations}

---

##### `Appintegrationsservice`<sup>Optional</sup> <a name="Appintegrationsservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice"></a>

```csharp
public string Appintegrationsservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrationsservice | AwsProvider#appintegrationsservice}

---

##### `Applicationautoscaling`<sup>Optional</sup> <a name="Applicationautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling"></a>

```csharp
public string Applicationautoscaling { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationautoscaling | AwsProvider#applicationautoscaling}

---

##### `Applicationinsights`<sup>Optional</sup> <a name="Applicationinsights" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights"></a>

```csharp
public string Applicationinsights { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationinsights | AwsProvider#applicationinsights}

---

##### `Applicationsignals`<sup>Optional</sup> <a name="Applicationsignals" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals"></a>

```csharp
public string Applicationsignals { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationsignals | AwsProvider#applicationsignals}

---

##### `Appmesh`<sup>Optional</sup> <a name="Appmesh" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh"></a>

```csharp
public string Appmesh { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appmesh | AwsProvider#appmesh}

---

##### `Appregistry`<sup>Optional</sup> <a name="Appregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry"></a>

```csharp
public string Appregistry { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appregistry | AwsProvider#appregistry}

---

##### `Apprunner`<sup>Optional</sup> <a name="Apprunner" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner"></a>

```csharp
public string Apprunner { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apprunner | AwsProvider#apprunner}

---

##### `Appstream`<sup>Optional</sup> <a name="Appstream" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream"></a>

```csharp
public string Appstream { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appstream | AwsProvider#appstream}

---

##### `Appsync`<sup>Optional</sup> <a name="Appsync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync"></a>

```csharp
public string Appsync { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appsync | AwsProvider#appsync}

---

##### `Arcregionswitch`<sup>Optional</sup> <a name="Arcregionswitch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch"></a>

```csharp
public string Arcregionswitch { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arcregionswitch | AwsProvider#arcregionswitch}

---

##### `Arczonalshift`<sup>Optional</sup> <a name="Arczonalshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift"></a>

```csharp
public string Arczonalshift { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arczonalshift | AwsProvider#arczonalshift}

---

##### `Athena`<sup>Optional</sup> <a name="Athena" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena"></a>

```csharp
public string Athena { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#athena | AwsProvider#athena}

---

##### `Auditmanager`<sup>Optional</sup> <a name="Auditmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager"></a>

```csharp
public string Auditmanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#auditmanager | AwsProvider#auditmanager}

---

##### `Autoscaling`<sup>Optional</sup> <a name="Autoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling"></a>

```csharp
public string Autoscaling { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscaling | AwsProvider#autoscaling}

---

##### `Autoscalingplans`<sup>Optional</sup> <a name="Autoscalingplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans"></a>

```csharp
public string Autoscalingplans { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscalingplans | AwsProvider#autoscalingplans}

---

##### `Backup`<sup>Optional</sup> <a name="Backup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup"></a>

```csharp
public string Backup { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#backup | AwsProvider#backup}

---

##### `Batch`<sup>Optional</sup> <a name="Batch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch"></a>

```csharp
public string Batch { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#batch | AwsProvider#batch}

---

##### `Bcmdataexports`<sup>Optional</sup> <a name="Bcmdataexports" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports"></a>

```csharp
public string Bcmdataexports { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bcmdataexports | AwsProvider#bcmdataexports}

---

##### `Beanstalk`<sup>Optional</sup> <a name="Beanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk"></a>

```csharp
public string Beanstalk { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#beanstalk | AwsProvider#beanstalk}

---

##### `Bedrock`<sup>Optional</sup> <a name="Bedrock" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock"></a>

```csharp
public string Bedrock { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrock | AwsProvider#bedrock}

---

##### `Bedrockagent`<sup>Optional</sup> <a name="Bedrockagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent"></a>

```csharp
public string Bedrockagent { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagent | AwsProvider#bedrockagent}

---

##### `Bedrockagentcore`<sup>Optional</sup> <a name="Bedrockagentcore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore"></a>

```csharp
public string Bedrockagentcore { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagentcore | AwsProvider#bedrockagentcore}

---

##### `Bedrockdataautomation`<sup>Optional</sup> <a name="Bedrockdataautomation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation"></a>

```csharp
public string Bedrockdataautomation { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockdataautomation | AwsProvider#bedrockdataautomation}

---

##### `Bedrockruntime`<sup>Optional</sup> <a name="Bedrockruntime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime"></a>

```csharp
public string Bedrockruntime { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockruntime | AwsProvider#bedrockruntime}

---

##### `Billing`<sup>Optional</sup> <a name="Billing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing"></a>

```csharp
public string Billing { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#billing | AwsProvider#billing}

---

##### `Budgets`<sup>Optional</sup> <a name="Budgets" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets"></a>

```csharp
public string Budgets { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#budgets | AwsProvider#budgets}

---

##### `Ce`<sup>Optional</sup> <a name="Ce" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce"></a>

```csharp
public string Ce { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ce | AwsProvider#ce}

---

##### `Chatbot`<sup>Optional</sup> <a name="Chatbot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot"></a>

```csharp
public string Chatbot { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chatbot | AwsProvider#chatbot}

---

##### `Chime`<sup>Optional</sup> <a name="Chime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime"></a>

```csharp
public string Chime { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chime | AwsProvider#chime}

---

##### `Chimesdkmediapipelines`<sup>Optional</sup> <a name="Chimesdkmediapipelines" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines"></a>

```csharp
public string Chimesdkmediapipelines { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkmediapipelines | AwsProvider#chimesdkmediapipelines}

---

##### `Chimesdkvoice`<sup>Optional</sup> <a name="Chimesdkvoice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice"></a>

```csharp
public string Chimesdkvoice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkvoice | AwsProvider#chimesdkvoice}

---

##### `Cleanrooms`<sup>Optional</sup> <a name="Cleanrooms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms"></a>

```csharp
public string Cleanrooms { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cleanrooms | AwsProvider#cleanrooms}

---

##### `Cloud9`<sup>Optional</sup> <a name="Cloud9" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9"></a>

```csharp
public string Cloud9 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloud9 | AwsProvider#cloud9}

---

##### `Cloudcontrol`<sup>Optional</sup> <a name="Cloudcontrol" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol"></a>

```csharp
public string Cloudcontrol { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrol | AwsProvider#cloudcontrol}

---

##### `Cloudcontrolapi`<sup>Optional</sup> <a name="Cloudcontrolapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi"></a>

```csharp
public string Cloudcontrolapi { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrolapi | AwsProvider#cloudcontrolapi}

---

##### `Cloudformation`<sup>Optional</sup> <a name="Cloudformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation"></a>

```csharp
public string Cloudformation { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudformation | AwsProvider#cloudformation}

---

##### `Cloudfront`<sup>Optional</sup> <a name="Cloudfront" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront"></a>

```csharp
public string Cloudfront { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfront | AwsProvider#cloudfront}

---

##### `Cloudfrontkeyvaluestore`<sup>Optional</sup> <a name="Cloudfrontkeyvaluestore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore"></a>

```csharp
public string Cloudfrontkeyvaluestore { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfrontkeyvaluestore | AwsProvider#cloudfrontkeyvaluestore}

---

##### `Cloudhsm`<sup>Optional</sup> <a name="Cloudhsm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm"></a>

```csharp
public string Cloudhsm { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsm | AwsProvider#cloudhsm}

---

##### `Cloudhsmv2`<sup>Optional</sup> <a name="Cloudhsmv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2"></a>

```csharp
public string Cloudhsmv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsmv2 | AwsProvider#cloudhsmv2}

---

##### `Cloudsearch`<sup>Optional</sup> <a name="Cloudsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch"></a>

```csharp
public string Cloudsearch { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudsearch | AwsProvider#cloudsearch}

---

##### `Cloudtrail`<sup>Optional</sup> <a name="Cloudtrail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail"></a>

```csharp
public string Cloudtrail { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudtrail | AwsProvider#cloudtrail}

---

##### `Cloudwatch`<sup>Optional</sup> <a name="Cloudwatch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch"></a>

```csharp
public string Cloudwatch { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatch | AwsProvider#cloudwatch}

---

##### `Cloudwatchevents`<sup>Optional</sup> <a name="Cloudwatchevents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents"></a>

```csharp
public string Cloudwatchevents { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevents | AwsProvider#cloudwatchevents}

---

##### `Cloudwatchevidently`<sup>Optional</sup> <a name="Cloudwatchevidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently"></a>

```csharp
public string Cloudwatchevidently { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevidently | AwsProvider#cloudwatchevidently}

---

##### `Cloudwatchlog`<sup>Optional</sup> <a name="Cloudwatchlog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog"></a>

```csharp
public string Cloudwatchlog { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlog | AwsProvider#cloudwatchlog}

---

##### `Cloudwatchlogs`<sup>Optional</sup> <a name="Cloudwatchlogs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs"></a>

```csharp
public string Cloudwatchlogs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlogs | AwsProvider#cloudwatchlogs}

---

##### `Cloudwatchobservabilityaccessmanager`<sup>Optional</sup> <a name="Cloudwatchobservabilityaccessmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager"></a>

```csharp
public string Cloudwatchobservabilityaccessmanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchobservabilityaccessmanager | AwsProvider#cloudwatchobservabilityaccessmanager}

---

##### `Cloudwatchomni`<sup>Optional</sup> <a name="Cloudwatchomni" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni"></a>

```csharp
public string Cloudwatchomni { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchomni | AwsProvider#cloudwatchomni}

---

##### `Cloudwatchrum`<sup>Optional</sup> <a name="Cloudwatchrum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum"></a>

```csharp
public string Cloudwatchrum { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchrum | AwsProvider#cloudwatchrum}

---

##### `Codeartifact`<sup>Optional</sup> <a name="Codeartifact" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact"></a>

```csharp
public string Codeartifact { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeartifact | AwsProvider#codeartifact}

---

##### `Codebuild`<sup>Optional</sup> <a name="Codebuild" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild"></a>

```csharp
public string Codebuild { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codebuild | AwsProvider#codebuild}

---

##### `Codecatalyst`<sup>Optional</sup> <a name="Codecatalyst" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst"></a>

```csharp
public string Codecatalyst { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecatalyst | AwsProvider#codecatalyst}

---

##### `Codecommit`<sup>Optional</sup> <a name="Codecommit" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit"></a>

```csharp
public string Codecommit { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecommit | AwsProvider#codecommit}

---

##### `Codeconnections`<sup>Optional</sup> <a name="Codeconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections"></a>

```csharp
public string Codeconnections { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeconnections | AwsProvider#codeconnections}

---

##### `Codedeploy`<sup>Optional</sup> <a name="Codedeploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy"></a>

```csharp
public string Codedeploy { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codedeploy | AwsProvider#codedeploy}

---

##### `Codeguruprofiler`<sup>Optional</sup> <a name="Codeguruprofiler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler"></a>

```csharp
public string Codeguruprofiler { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeguruprofiler | AwsProvider#codeguruprofiler}

---

##### `Codegurureviewer`<sup>Optional</sup> <a name="Codegurureviewer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer"></a>

```csharp
public string Codegurureviewer { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codegurureviewer | AwsProvider#codegurureviewer}

---

##### `Codepipeline`<sup>Optional</sup> <a name="Codepipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline"></a>

```csharp
public string Codepipeline { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codepipeline | AwsProvider#codepipeline}

---

##### `Codestarconnections`<sup>Optional</sup> <a name="Codestarconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections"></a>

```csharp
public string Codestarconnections { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarconnections | AwsProvider#codestarconnections}

---

##### `Codestarnotifications`<sup>Optional</sup> <a name="Codestarnotifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications"></a>

```csharp
public string Codestarnotifications { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarnotifications | AwsProvider#codestarnotifications}

---

##### `Cognitoidentity`<sup>Optional</sup> <a name="Cognitoidentity" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity"></a>

```csharp
public string Cognitoidentity { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentity | AwsProvider#cognitoidentity}

---

##### `Cognitoidentityprovider`<sup>Optional</sup> <a name="Cognitoidentityprovider" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider"></a>

```csharp
public string Cognitoidentityprovider { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentityprovider | AwsProvider#cognitoidentityprovider}

---

##### `Cognitoidp`<sup>Optional</sup> <a name="Cognitoidp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp"></a>

```csharp
public string Cognitoidp { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidp | AwsProvider#cognitoidp}

---

##### `Comprehend`<sup>Optional</sup> <a name="Comprehend" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend"></a>

```csharp
public string Comprehend { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#comprehend | AwsProvider#comprehend}

---

##### `Computeoptimizer`<sup>Optional</sup> <a name="Computeoptimizer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer"></a>

```csharp
public string Computeoptimizer { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#computeoptimizer | AwsProvider#computeoptimizer}

---

##### `Config`<sup>Optional</sup> <a name="Config" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config"></a>

```csharp
public string Config { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#config | AwsProvider#config}

---

##### `Configservice`<sup>Optional</sup> <a name="Configservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice"></a>

```csharp
public string Configservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#configservice | AwsProvider#configservice}

---

##### `Connect`<sup>Optional</sup> <a name="Connect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect"></a>

```csharp
public string Connect { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connect | AwsProvider#connect}

---

##### `Connectcases`<sup>Optional</sup> <a name="Connectcases" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases"></a>

```csharp
public string Connectcases { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connectcases | AwsProvider#connectcases}

---

##### `Continuum`<sup>Optional</sup> <a name="Continuum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum"></a>

```csharp
public string Continuum { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#continuum | AwsProvider#continuum}

---

##### `Controltower`<sup>Optional</sup> <a name="Controltower" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower"></a>

```csharp
public string Controltower { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#controltower | AwsProvider#controltower}

---

##### `Costandusagereportservice`<sup>Optional</sup> <a name="Costandusagereportservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice"></a>

```csharp
public string Costandusagereportservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costandusagereportservice | AwsProvider#costandusagereportservice}

---

##### `Costexplorer`<sup>Optional</sup> <a name="Costexplorer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer"></a>

```csharp
public string Costexplorer { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costexplorer | AwsProvider#costexplorer}

---

##### `Costoptimizationhub`<sup>Optional</sup> <a name="Costoptimizationhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub"></a>

```csharp
public string Costoptimizationhub { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costoptimizationhub | AwsProvider#costoptimizationhub}

---

##### `Cur`<sup>Optional</sup> <a name="Cur" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur"></a>

```csharp
public string Cur { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cur | AwsProvider#cur}

---

##### `Customerprofiles`<sup>Optional</sup> <a name="Customerprofiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles"></a>

```csharp
public string Customerprofiles { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#customerprofiles | AwsProvider#customerprofiles}

---

##### `Databasemigration`<sup>Optional</sup> <a name="Databasemigration" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration"></a>

```csharp
public string Databasemigration { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigration | AwsProvider#databasemigration}

---

##### `Databasemigrationservice`<sup>Optional</sup> <a name="Databasemigrationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice"></a>

```csharp
public string Databasemigrationservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigrationservice | AwsProvider#databasemigrationservice}

---

##### `Databrew`<sup>Optional</sup> <a name="Databrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew"></a>

```csharp
public string Databrew { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databrew | AwsProvider#databrew}

---

##### `Dataexchange`<sup>Optional</sup> <a name="Dataexchange" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange"></a>

```csharp
public string Dataexchange { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dataexchange | AwsProvider#dataexchange}

---

##### `Datapipeline`<sup>Optional</sup> <a name="Datapipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline"></a>

```csharp
public string Datapipeline { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datapipeline | AwsProvider#datapipeline}

---

##### `Datasync`<sup>Optional</sup> <a name="Datasync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync"></a>

```csharp
public string Datasync { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datasync | AwsProvider#datasync}

---

##### `Datazone`<sup>Optional</sup> <a name="Datazone" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone"></a>

```csharp
public string Datazone { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datazone | AwsProvider#datazone}

---

##### `Dax`<sup>Optional</sup> <a name="Dax" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax"></a>

```csharp
public string Dax { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dax | AwsProvider#dax}

---

##### `Deploy`<sup>Optional</sup> <a name="Deploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy"></a>

```csharp
public string Deploy { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#deploy | AwsProvider#deploy}

---

##### `Detective`<sup>Optional</sup> <a name="Detective" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective"></a>

```csharp
public string Detective { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#detective | AwsProvider#detective}

---

##### `Devicefarm`<sup>Optional</sup> <a name="Devicefarm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm"></a>

```csharp
public string Devicefarm { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devicefarm | AwsProvider#devicefarm}

---

##### `Devopsagent`<sup>Optional</sup> <a name="Devopsagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent"></a>

```csharp
public string Devopsagent { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsagent | AwsProvider#devopsagent}

---

##### `Devopsguru`<sup>Optional</sup> <a name="Devopsguru" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru"></a>

```csharp
public string Devopsguru { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsguru | AwsProvider#devopsguru}

---

##### `Directconnect`<sup>Optional</sup> <a name="Directconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect"></a>

```csharp
public string Directconnect { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directconnect | AwsProvider#directconnect}

---

##### `Directoryservice`<sup>Optional</sup> <a name="Directoryservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice"></a>

```csharp
public string Directoryservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservice | AwsProvider#directoryservice}

---

##### `Directoryservicedata`<sup>Optional</sup> <a name="Directoryservicedata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata"></a>

```csharp
public string Directoryservicedata { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservicedata | AwsProvider#directoryservicedata}

---

##### `Dlm`<sup>Optional</sup> <a name="Dlm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm"></a>

```csharp
public string Dlm { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dlm | AwsProvider#dlm}

---

##### `Dms`<sup>Optional</sup> <a name="Dms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms"></a>

```csharp
public string Dms { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dms | AwsProvider#dms}

---

##### `Docdb`<sup>Optional</sup> <a name="Docdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb"></a>

```csharp
public string Docdb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdb | AwsProvider#docdb}

---

##### `Docdbelastic`<sup>Optional</sup> <a name="Docdbelastic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic"></a>

```csharp
public string Docdbelastic { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdbelastic | AwsProvider#docdbelastic}

---

##### `Drs`<sup>Optional</sup> <a name="Drs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs"></a>

```csharp
public string Drs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#drs | AwsProvider#drs}

---

##### `Ds`<sup>Optional</sup> <a name="Ds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds"></a>

```csharp
public string Ds { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ds | AwsProvider#ds}

---

##### `Dsql`<sup>Optional</sup> <a name="Dsql" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql"></a>

```csharp
public string Dsql { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dsql | AwsProvider#dsql}

---

##### `Dynamodb`<sup>Optional</sup> <a name="Dynamodb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb"></a>

```csharp
public string Dynamodb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dynamodb | AwsProvider#dynamodb}

---

##### `Ec2`<sup>Optional</sup> <a name="Ec2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2"></a>

```csharp
public string Ec2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2 | AwsProvider#ec2}

---

##### `Ecr`<sup>Optional</sup> <a name="Ecr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr"></a>

```csharp
public string Ecr { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecr | AwsProvider#ecr}

---

##### `Ecrpublic`<sup>Optional</sup> <a name="Ecrpublic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic"></a>

```csharp
public string Ecrpublic { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecrpublic | AwsProvider#ecrpublic}

---

##### `Ecs`<sup>Optional</sup> <a name="Ecs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs"></a>

```csharp
public string Ecs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecs | AwsProvider#ecs}

---

##### `Efs`<sup>Optional</sup> <a name="Efs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs"></a>

```csharp
public string Efs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#efs | AwsProvider#efs}

---

##### `Eks`<sup>Optional</sup> <a name="Eks" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks"></a>

```csharp
public string Eks { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eks | AwsProvider#eks}

---

##### `Elasticache`<sup>Optional</sup> <a name="Elasticache" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache"></a>

```csharp
public string Elasticache { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticache | AwsProvider#elasticache}

---

##### `Elasticbeanstalk`<sup>Optional</sup> <a name="Elasticbeanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk"></a>

```csharp
public string Elasticbeanstalk { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticbeanstalk | AwsProvider#elasticbeanstalk}

---

##### `Elasticloadbalancing`<sup>Optional</sup> <a name="Elasticloadbalancing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing"></a>

```csharp
public string Elasticloadbalancing { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancing | AwsProvider#elasticloadbalancing}

---

##### `Elasticloadbalancingv2`<sup>Optional</sup> <a name="Elasticloadbalancingv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2"></a>

```csharp
public string Elasticloadbalancingv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancingv2 | AwsProvider#elasticloadbalancingv2}

---

##### `Elasticsearch`<sup>Optional</sup> <a name="Elasticsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch"></a>

```csharp
public string Elasticsearch { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearch | AwsProvider#elasticsearch}

---

##### `Elasticsearchservice`<sup>Optional</sup> <a name="Elasticsearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice"></a>

```csharp
public string Elasticsearchservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearchservice | AwsProvider#elasticsearchservice}

---

##### `Elastictranscoder`<sup>Optional</sup> <a name="Elastictranscoder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder"></a>

```csharp
public string Elastictranscoder { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elastictranscoder | AwsProvider#elastictranscoder}

---

##### `Elb`<sup>Optional</sup> <a name="Elb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb"></a>

```csharp
public string Elb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elb | AwsProvider#elb}

---

##### `Elbv2`<sup>Optional</sup> <a name="Elbv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2"></a>

```csharp
public string Elbv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elbv2 | AwsProvider#elbv2}

---

##### `Emr`<sup>Optional</sup> <a name="Emr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr"></a>

```csharp
public string Emr { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emr | AwsProvider#emr}

---

##### `Emrcontainers`<sup>Optional</sup> <a name="Emrcontainers" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers"></a>

```csharp
public string Emrcontainers { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrcontainers | AwsProvider#emrcontainers}

---

##### `Emrserverless`<sup>Optional</sup> <a name="Emrserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless"></a>

```csharp
public string Emrserverless { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrserverless | AwsProvider#emrserverless}

---

##### `Es`<sup>Optional</sup> <a name="Es" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es"></a>

```csharp
public string Es { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#es | AwsProvider#es}

---

##### `Eventbridge`<sup>Optional</sup> <a name="Eventbridge" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge"></a>

```csharp
public string Eventbridge { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridge | AwsProvider#eventbridge}

---

##### `Eventbridgev2`<sup>Optional</sup> <a name="Eventbridgev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2"></a>

```csharp
public string Eventbridgev2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridgev2 | AwsProvider#eventbridgev2}

---

##### `Events`<sup>Optional</sup> <a name="Events" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events"></a>

```csharp
public string Events { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#events | AwsProvider#events}

---

##### `Evidently`<sup>Optional</sup> <a name="Evidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently"></a>

```csharp
public string Evidently { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evidently | AwsProvider#evidently}

---

##### `Evs`<sup>Optional</sup> <a name="Evs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs"></a>

```csharp
public string Evs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evs | AwsProvider#evs}

---

##### `Finspace`<sup>Optional</sup> <a name="Finspace" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace"></a>

```csharp
public string Finspace { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#finspace | AwsProvider#finspace}

---

##### `Firehose`<sup>Optional</sup> <a name="Firehose" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose"></a>

```csharp
public string Firehose { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#firehose | AwsProvider#firehose}

---

##### `Fis`<sup>Optional</sup> <a name="Fis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis"></a>

```csharp
public string Fis { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fis | AwsProvider#fis}

---

##### `Fms`<sup>Optional</sup> <a name="Fms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms"></a>

```csharp
public string Fms { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fms | AwsProvider#fms}

---

##### `Fsx`<sup>Optional</sup> <a name="Fsx" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx"></a>

```csharp
public string Fsx { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fsx | AwsProvider#fsx}

---

##### `Gamelift`<sup>Optional</sup> <a name="Gamelift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift"></a>

```csharp
public string Gamelift { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gamelift | AwsProvider#gamelift}

---

##### `Glacier`<sup>Optional</sup> <a name="Glacier" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier"></a>

```csharp
public string Glacier { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glacier | AwsProvider#glacier}

---

##### `Globalaccelerator`<sup>Optional</sup> <a name="Globalaccelerator" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator"></a>

```csharp
public string Globalaccelerator { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#globalaccelerator | AwsProvider#globalaccelerator}

---

##### `Glue`<sup>Optional</sup> <a name="Glue" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue"></a>

```csharp
public string Glue { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glue | AwsProvider#glue}

---

##### `Gluedatabrew`<sup>Optional</sup> <a name="Gluedatabrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew"></a>

```csharp
public string Gluedatabrew { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gluedatabrew | AwsProvider#gluedatabrew}

---

##### `Grafana`<sup>Optional</sup> <a name="Grafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana"></a>

```csharp
public string Grafana { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#grafana | AwsProvider#grafana}

---

##### `Greengrass`<sup>Optional</sup> <a name="Greengrass" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass"></a>

```csharp
public string Greengrass { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#greengrass | AwsProvider#greengrass}

---

##### `Groundstation`<sup>Optional</sup> <a name="Groundstation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation"></a>

```csharp
public string Groundstation { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#groundstation | AwsProvider#groundstation}

---

##### `Guardduty`<sup>Optional</sup> <a name="Guardduty" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty"></a>

```csharp
public string Guardduty { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#guardduty | AwsProvider#guardduty}

---

##### `Healthlake`<sup>Optional</sup> <a name="Healthlake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake"></a>

```csharp
public string Healthlake { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#healthlake | AwsProvider#healthlake}

---

##### `Iam`<sup>Optional</sup> <a name="Iam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam"></a>

```csharp
public string Iam { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iam | AwsProvider#iam}

---

##### `Identitystore`<sup>Optional</sup> <a name="Identitystore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore"></a>

```csharp
public string Identitystore { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#identitystore | AwsProvider#identitystore}

---

##### `Imagebuilder`<sup>Optional</sup> <a name="Imagebuilder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder"></a>

```csharp
public string Imagebuilder { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#imagebuilder | AwsProvider#imagebuilder}

---

##### `Inspector`<sup>Optional</sup> <a name="Inspector" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector"></a>

```csharp
public string Inspector { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector | AwsProvider#inspector}

---

##### `Inspector2`<sup>Optional</sup> <a name="Inspector2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2"></a>

```csharp
public string Inspector2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector2 | AwsProvider#inspector2}

---

##### `Inspectorv2`<sup>Optional</sup> <a name="Inspectorv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2"></a>

```csharp
public string Inspectorv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspectorv2 | AwsProvider#inspectorv2}

---

##### `Interconnect`<sup>Optional</sup> <a name="Interconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect"></a>

```csharp
public string Interconnect { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#interconnect | AwsProvider#interconnect}

---

##### `Internetmonitor`<sup>Optional</sup> <a name="Internetmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor"></a>

```csharp
public string Internetmonitor { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#internetmonitor | AwsProvider#internetmonitor}

---

##### `Invoicing`<sup>Optional</sup> <a name="Invoicing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing"></a>

```csharp
public string Invoicing { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#invoicing | AwsProvider#invoicing}

---

##### `Iot`<sup>Optional</sup> <a name="Iot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot"></a>

```csharp
public string Iot { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iot | AwsProvider#iot}

---

##### `Ivs`<sup>Optional</sup> <a name="Ivs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs"></a>

```csharp
public string Ivs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivs | AwsProvider#ivs}

---

##### `Ivschat`<sup>Optional</sup> <a name="Ivschat" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat"></a>

```csharp
public string Ivschat { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivschat | AwsProvider#ivschat}

---

##### `Kafka`<sup>Optional</sup> <a name="Kafka" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka"></a>

```csharp
public string Kafka { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafka | AwsProvider#kafka}

---

##### `Kafkaconnect`<sup>Optional</sup> <a name="Kafkaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect"></a>

```csharp
public string Kafkaconnect { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafkaconnect | AwsProvider#kafkaconnect}

---

##### `Kendra`<sup>Optional</sup> <a name="Kendra" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra"></a>

```csharp
public string Kendra { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kendra | AwsProvider#kendra}

---

##### `Keyspaces`<sup>Optional</sup> <a name="Keyspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces"></a>

```csharp
public string Keyspaces { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keyspaces | AwsProvider#keyspaces}

---

##### `Kinesis`<sup>Optional</sup> <a name="Kinesis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis"></a>

```csharp
public string Kinesis { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesis | AwsProvider#kinesis}

---

##### `Kinesisanalytics`<sup>Optional</sup> <a name="Kinesisanalytics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics"></a>

```csharp
public string Kinesisanalytics { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalytics | AwsProvider#kinesisanalytics}

---

##### `Kinesisanalyticsv2`<sup>Optional</sup> <a name="Kinesisanalyticsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2"></a>

```csharp
public string Kinesisanalyticsv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalyticsv2 | AwsProvider#kinesisanalyticsv2}

---

##### `Kinesisvideo`<sup>Optional</sup> <a name="Kinesisvideo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo"></a>

```csharp
public string Kinesisvideo { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisvideo | AwsProvider#kinesisvideo}

---

##### `Kms`<sup>Optional</sup> <a name="Kms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms"></a>

```csharp
public string Kms { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kms | AwsProvider#kms}

---

##### `Lakeformation`<sup>Optional</sup> <a name="Lakeformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation"></a>

```csharp
public string Lakeformation { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lakeformation | AwsProvider#lakeformation}

---

##### `Lambda`<sup>Optional</sup> <a name="Lambda" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda"></a>

```csharp
public string Lambda { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambda | AwsProvider#lambda}

---

##### `Lambdacore`<sup>Optional</sup> <a name="Lambdacore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore"></a>

```csharp
public string Lambdacore { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdacore | AwsProvider#lambdacore}

---

##### `Lambdamicrovms`<sup>Optional</sup> <a name="Lambdamicrovms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms"></a>

```csharp
public string Lambdamicrovms { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdamicrovms | AwsProvider#lambdamicrovms}

---

##### `Lambdaweb`<sup>Optional</sup> <a name="Lambdaweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb"></a>

```csharp
public string Lambdaweb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdaweb | AwsProvider#lambdaweb}

---

##### `Launchwizard`<sup>Optional</sup> <a name="Launchwizard" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard"></a>

```csharp
public string Launchwizard { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#launchwizard | AwsProvider#launchwizard}

---

##### `Lex`<sup>Optional</sup> <a name="Lex" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex"></a>

```csharp
public string Lex { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lex | AwsProvider#lex}

---

##### `Lexmodelbuilding`<sup>Optional</sup> <a name="Lexmodelbuilding" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding"></a>

```csharp
public string Lexmodelbuilding { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuilding | AwsProvider#lexmodelbuilding}

---

##### `Lexmodelbuildingservice`<sup>Optional</sup> <a name="Lexmodelbuildingservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice"></a>

```csharp
public string Lexmodelbuildingservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuildingservice | AwsProvider#lexmodelbuildingservice}

---

##### `Lexmodels`<sup>Optional</sup> <a name="Lexmodels" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels"></a>

```csharp
public string Lexmodels { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodels | AwsProvider#lexmodels}

---

##### `Lexmodelsv2`<sup>Optional</sup> <a name="Lexmodelsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2"></a>

```csharp
public string Lexmodelsv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelsv2 | AwsProvider#lexmodelsv2}

---

##### `Lexv2Models`<sup>Optional</sup> <a name="Lexv2Models" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models"></a>

```csharp
public string Lexv2Models { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexv2models | AwsProvider#lexv2models}

---

##### `Licensemanager`<sup>Optional</sup> <a name="Licensemanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager"></a>

```csharp
public string Licensemanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#licensemanager | AwsProvider#licensemanager}

---

##### `Lightsail`<sup>Optional</sup> <a name="Lightsail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail"></a>

```csharp
public string Lightsail { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lightsail | AwsProvider#lightsail}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location"></a>

```csharp
public string Location { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#location | AwsProvider#location}

---

##### `Locationservice`<sup>Optional</sup> <a name="Locationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice"></a>

```csharp
public string Locationservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#locationservice | AwsProvider#locationservice}

---

##### `Logs`<sup>Optional</sup> <a name="Logs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs"></a>

```csharp
public string Logs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#logs | AwsProvider#logs}

---

##### `M2`<sup>Optional</sup> <a name="M2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2"></a>

```csharp
public string M2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#m2 | AwsProvider#m2}

---

##### `Macie2`<sup>Optional</sup> <a name="Macie2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2"></a>

```csharp
public string Macie2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#macie2 | AwsProvider#macie2}

---

##### `Mailmanager`<sup>Optional</sup> <a name="Mailmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager"></a>

```csharp
public string Mailmanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mailmanager | AwsProvider#mailmanager}

---

##### `Managedgrafana`<sup>Optional</sup> <a name="Managedgrafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana"></a>

```csharp
public string Managedgrafana { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#managedgrafana | AwsProvider#managedgrafana}

---

##### `Mediaconnect`<sup>Optional</sup> <a name="Mediaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect"></a>

```csharp
public string Mediaconnect { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconnect | AwsProvider#mediaconnect}

---

##### `Mediaconvert`<sup>Optional</sup> <a name="Mediaconvert" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert"></a>

```csharp
public string Mediaconvert { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconvert | AwsProvider#mediaconvert}

---

##### `Medialive`<sup>Optional</sup> <a name="Medialive" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive"></a>

```csharp
public string Medialive { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#medialive | AwsProvider#medialive}

---

##### `Mediapackage`<sup>Optional</sup> <a name="Mediapackage" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage"></a>

```csharp
public string Mediapackage { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackage | AwsProvider#mediapackage}

---

##### `Mediapackagev2`<sup>Optional</sup> <a name="Mediapackagev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2"></a>

```csharp
public string Mediapackagev2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagev2 | AwsProvider#mediapackagev2}

---

##### `Mediapackagevod`<sup>Optional</sup> <a name="Mediapackagevod" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod"></a>

```csharp
public string Mediapackagevod { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagevod | AwsProvider#mediapackagevod}

---

##### `Mediastore`<sup>Optional</sup> <a name="Mediastore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore"></a>

```csharp
public string Mediastore { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediastore | AwsProvider#mediastore}

---

##### `Memorydb`<sup>Optional</sup> <a name="Memorydb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb"></a>

```csharp
public string Memorydb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#memorydb | AwsProvider#memorydb}

---

##### `Mgn`<sup>Optional</sup> <a name="Mgn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn"></a>

```csharp
public string Mgn { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mgn | AwsProvider#mgn}

---

##### `Mpa`<sup>Optional</sup> <a name="Mpa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa"></a>

```csharp
public string Mpa { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mpa | AwsProvider#mpa}

---

##### `Mq`<sup>Optional</sup> <a name="Mq" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq"></a>

```csharp
public string Mq { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mq | AwsProvider#mq}

---

##### `Msk`<sup>Optional</sup> <a name="Msk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk"></a>

```csharp
public string Msk { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#msk | AwsProvider#msk}

---

##### `Mwaa`<sup>Optional</sup> <a name="Mwaa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa"></a>

```csharp
public string Mwaa { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaa | AwsProvider#mwaa}

---

##### `Mwaaserverless`<sup>Optional</sup> <a name="Mwaaserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless"></a>

```csharp
public string Mwaaserverless { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaaserverless | AwsProvider#mwaaserverless}

---

##### `Neptune`<sup>Optional</sup> <a name="Neptune" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune"></a>

```csharp
public string Neptune { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptune | AwsProvider#neptune}

---

##### `Neptunegraph`<sup>Optional</sup> <a name="Neptunegraph" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph"></a>

```csharp
public string Neptunegraph { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptunegraph | AwsProvider#neptunegraph}

---

##### `Networkfirewall`<sup>Optional</sup> <a name="Networkfirewall" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall"></a>

```csharp
public string Networkfirewall { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkfirewall | AwsProvider#networkfirewall}

---

##### `Networkflowmonitor`<sup>Optional</sup> <a name="Networkflowmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor"></a>

```csharp
public string Networkflowmonitor { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkflowmonitor | AwsProvider#networkflowmonitor}

---

##### `Networkmanager`<sup>Optional</sup> <a name="Networkmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager"></a>

```csharp
public string Networkmanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmanager | AwsProvider#networkmanager}

---

##### `Networkmonitor`<sup>Optional</sup> <a name="Networkmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor"></a>

```csharp
public string Networkmonitor { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmonitor | AwsProvider#networkmonitor}

---

##### `Networksecuritymanager`<sup>Optional</sup> <a name="Networksecuritymanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager"></a>

```csharp
public string Networksecuritymanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networksecuritymanager | AwsProvider#networksecuritymanager}

---

##### `Notifications`<sup>Optional</sup> <a name="Notifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications"></a>

```csharp
public string Notifications { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notifications | AwsProvider#notifications}

---

##### `Notificationscontacts`<sup>Optional</sup> <a name="Notificationscontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts"></a>

```csharp
public string Notificationscontacts { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notificationscontacts | AwsProvider#notificationscontacts}

---

##### `Oam`<sup>Optional</sup> <a name="Oam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam"></a>

```csharp
public string Oam { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#oam | AwsProvider#oam}

---

##### `Observabilityadmin`<sup>Optional</sup> <a name="Observabilityadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin"></a>

```csharp
public string Observabilityadmin { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#observabilityadmin | AwsProvider#observabilityadmin}

---

##### `Odb`<sup>Optional</sup> <a name="Odb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb"></a>

```csharp
public string Odb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#odb | AwsProvider#odb}

---

##### `Opensearch`<sup>Optional</sup> <a name="Opensearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch"></a>

```csharp
public string Opensearch { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearch | AwsProvider#opensearch}

---

##### `Opensearchingestion`<sup>Optional</sup> <a name="Opensearchingestion" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion"></a>

```csharp
public string Opensearchingestion { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchingestion | AwsProvider#opensearchingestion}

---

##### `Opensearchserverless`<sup>Optional</sup> <a name="Opensearchserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless"></a>

```csharp
public string Opensearchserverless { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchserverless | AwsProvider#opensearchserverless}

---

##### `Opensearchservice`<sup>Optional</sup> <a name="Opensearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice"></a>

```csharp
public string Opensearchservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchservice | AwsProvider#opensearchservice}

---

##### `Organizations`<sup>Optional</sup> <a name="Organizations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations"></a>

```csharp
public string Organizations { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#organizations | AwsProvider#organizations}

---

##### `Osis`<sup>Optional</sup> <a name="Osis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis"></a>

```csharp
public string Osis { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#osis | AwsProvider#osis}

---

##### `Outposts`<sup>Optional</sup> <a name="Outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts"></a>

```csharp
public string Outposts { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#outposts | AwsProvider#outposts}

---

##### `Paymentcryptography`<sup>Optional</sup> <a name="Paymentcryptography" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography"></a>

```csharp
public string Paymentcryptography { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#paymentcryptography | AwsProvider#paymentcryptography}

---

##### `Pcaconnectorad`<sup>Optional</sup> <a name="Pcaconnectorad" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad"></a>

```csharp
public string Pcaconnectorad { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcaconnectorad | AwsProvider#pcaconnectorad}

---

##### `Pcs`<sup>Optional</sup> <a name="Pcs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs"></a>

```csharp
public string Pcs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcs | AwsProvider#pcs}

---

##### `Pinpoint`<sup>Optional</sup> <a name="Pinpoint" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint"></a>

```csharp
public string Pinpoint { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpoint | AwsProvider#pinpoint}

---

##### `Pinpointsmsvoicev2`<sup>Optional</sup> <a name="Pinpointsmsvoicev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2"></a>

```csharp
public string Pinpointsmsvoicev2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpointsmsvoicev2 | AwsProvider#pinpointsmsvoicev2}

---

##### `Pipes`<sup>Optional</sup> <a name="Pipes" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes"></a>

```csharp
public string Pipes { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pipes | AwsProvider#pipes}

---

##### `Polly`<sup>Optional</sup> <a name="Polly" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly"></a>

```csharp
public string Polly { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#polly | AwsProvider#polly}

---

##### `Pricing`<sup>Optional</sup> <a name="Pricing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing"></a>

```csharp
public string Pricing { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricing | AwsProvider#pricing}

---

##### `Pricingplanmanager`<sup>Optional</sup> <a name="Pricingplanmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager"></a>

```csharp
public string Pricingplanmanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricingplanmanager | AwsProvider#pricingplanmanager}

---

##### `Prometheus`<sup>Optional</sup> <a name="Prometheus" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus"></a>

```csharp
public string Prometheus { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheus | AwsProvider#prometheus}

---

##### `Prometheusservice`<sup>Optional</sup> <a name="Prometheusservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice"></a>

```csharp
public string Prometheusservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheusservice | AwsProvider#prometheusservice}

---

##### `Qbusiness`<sup>Optional</sup> <a name="Qbusiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness"></a>

```csharp
public string Qbusiness { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qbusiness | AwsProvider#qbusiness}

---

##### `Qldb`<sup>Optional</sup> <a name="Qldb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb"></a>

```csharp
public string Qldb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qldb | AwsProvider#qldb}

---

##### `Quicksight`<sup>Optional</sup> <a name="Quicksight" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight"></a>

```csharp
public string Quicksight { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#quicksight | AwsProvider#quicksight}

---

##### `Ram`<sup>Optional</sup> <a name="Ram" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram"></a>

```csharp
public string Ram { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ram | AwsProvider#ram}

---

##### `Rbin`<sup>Optional</sup> <a name="Rbin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin"></a>

```csharp
public string Rbin { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rbin | AwsProvider#rbin}

---

##### `Rds`<sup>Optional</sup> <a name="Rds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds"></a>

```csharp
public string Rds { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rds | AwsProvider#rds}

---

##### `Rdsdata`<sup>Optional</sup> <a name="Rdsdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata"></a>

```csharp
public string Rdsdata { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdata | AwsProvider#rdsdata}

---

##### `Rdsdataservice`<sup>Optional</sup> <a name="Rdsdataservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice"></a>

```csharp
public string Rdsdataservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdataservice | AwsProvider#rdsdataservice}

---

##### `Recyclebin`<sup>Optional</sup> <a name="Recyclebin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin"></a>

```csharp
public string Recyclebin { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#recyclebin | AwsProvider#recyclebin}

---

##### `Redshift`<sup>Optional</sup> <a name="Redshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift"></a>

```csharp
public string Redshift { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshift | AwsProvider#redshift}

---

##### `Redshiftdata`<sup>Optional</sup> <a name="Redshiftdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata"></a>

```csharp
public string Redshiftdata { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdata | AwsProvider#redshiftdata}

---

##### `Redshiftdataapiservice`<sup>Optional</sup> <a name="Redshiftdataapiservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice"></a>

```csharp
public string Redshiftdataapiservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdataapiservice | AwsProvider#redshiftdataapiservice}

---

##### `Redshiftserverless`<sup>Optional</sup> <a name="Redshiftserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless"></a>

```csharp
public string Redshiftserverless { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftserverless | AwsProvider#redshiftserverless}

---

##### `Rekognition`<sup>Optional</sup> <a name="Rekognition" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition"></a>

```csharp
public string Rekognition { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rekognition | AwsProvider#rekognition}

---

##### `Resiliencehub`<sup>Optional</sup> <a name="Resiliencehub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub"></a>

```csharp
public string Resiliencehub { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehub | AwsProvider#resiliencehub}

---

##### `Resiliencehubv2`<sup>Optional</sup> <a name="Resiliencehubv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2"></a>

```csharp
public string Resiliencehubv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehubv2 | AwsProvider#resiliencehubv2}

---

##### `Resourceexplorer2`<sup>Optional</sup> <a name="Resourceexplorer2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2"></a>

```csharp
public string Resourceexplorer2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourceexplorer2 | AwsProvider#resourceexplorer2}

---

##### `Resourcegroups`<sup>Optional</sup> <a name="Resourcegroups" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups"></a>

```csharp
public string Resourcegroups { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroups | AwsProvider#resourcegroups}

---

##### `Resourcegroupstagging`<sup>Optional</sup> <a name="Resourcegroupstagging" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging"></a>

```csharp
public string Resourcegroupstagging { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstagging | AwsProvider#resourcegroupstagging}

---

##### `Resourcegroupstaggingapi`<sup>Optional</sup> <a name="Resourcegroupstaggingapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi"></a>

```csharp
public string Resourcegroupstaggingapi { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstaggingapi | AwsProvider#resourcegroupstaggingapi}

---

##### `Rolesanywhere`<sup>Optional</sup> <a name="Rolesanywhere" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere"></a>

```csharp
public string Rolesanywhere { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rolesanywhere | AwsProvider#rolesanywhere}

---

##### `Route53`<sup>Optional</sup> <a name="Route53" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53"></a>

```csharp
public string Route53 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53 | AwsProvider#route53}

---

##### `Route53Domains`<sup>Optional</sup> <a name="Route53Domains" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains"></a>

```csharp
public string Route53Domains { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53domains | AwsProvider#route53domains}

---

##### `Route53Profiles`<sup>Optional</sup> <a name="Route53Profiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles"></a>

```csharp
public string Route53Profiles { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53profiles | AwsProvider#route53profiles}

---

##### `Route53Recoverycontrolconfig`<sup>Optional</sup> <a name="Route53Recoverycontrolconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig"></a>

```csharp
public string Route53Recoverycontrolconfig { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoverycontrolconfig | AwsProvider#route53recoverycontrolconfig}

---

##### `Route53Recoveryreadiness`<sup>Optional</sup> <a name="Route53Recoveryreadiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness"></a>

```csharp
public string Route53Recoveryreadiness { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoveryreadiness | AwsProvider#route53recoveryreadiness}

---

##### `Route53Resolver`<sup>Optional</sup> <a name="Route53Resolver" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver"></a>

```csharp
public string Route53Resolver { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53resolver | AwsProvider#route53resolver}

---

##### `Rum`<sup>Optional</sup> <a name="Rum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum"></a>

```csharp
public string Rum { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rum | AwsProvider#rum}

---

##### `S3`<sup>Optional</sup> <a name="S3" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3"></a>

```csharp
public string S3 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3 | AwsProvider#s3}

---

##### `S3Api`<sup>Optional</sup> <a name="S3Api" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api"></a>

```csharp
public string S3Api { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3api | AwsProvider#s3api}

---

##### `S3Control`<sup>Optional</sup> <a name="S3Control" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control"></a>

```csharp
public string S3Control { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3control | AwsProvider#s3control}

---

##### `S3Files`<sup>Optional</sup> <a name="S3Files" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files"></a>

```csharp
public string S3Files { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3files | AwsProvider#s3files}

---

##### `S3Outposts`<sup>Optional</sup> <a name="S3Outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts"></a>

```csharp
public string S3Outposts { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3outposts | AwsProvider#s3outposts}

---

##### `S3Tables`<sup>Optional</sup> <a name="S3Tables" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables"></a>

```csharp
public string S3Tables { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3tables | AwsProvider#s3tables}

---

##### `S3Vectors`<sup>Optional</sup> <a name="S3Vectors" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors"></a>

```csharp
public string S3Vectors { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3vectors | AwsProvider#s3vectors}

---

##### `Sagemaker`<sup>Optional</sup> <a name="Sagemaker" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker"></a>

```csharp
public string Sagemaker { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sagemaker | AwsProvider#sagemaker}

---

##### `Savingsplans`<sup>Optional</sup> <a name="Savingsplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans"></a>

```csharp
public string Savingsplans { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#savingsplans | AwsProvider#savingsplans}

---

##### `Scheduler`<sup>Optional</sup> <a name="Scheduler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler"></a>

```csharp
public string Scheduler { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#scheduler | AwsProvider#scheduler}

---

##### `Schemas`<sup>Optional</sup> <a name="Schemas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas"></a>

```csharp
public string Schemas { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#schemas | AwsProvider#schemas}

---

##### `Secretsmanager`<sup>Optional</sup> <a name="Secretsmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager"></a>

```csharp
public string Secretsmanager { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secretsmanager | AwsProvider#secretsmanager}

---

##### `Securityhub`<sup>Optional</sup> <a name="Securityhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub"></a>

```csharp
public string Securityhub { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityhub | AwsProvider#securityhub}

---

##### `Securityir`<sup>Optional</sup> <a name="Securityir" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir"></a>

```csharp
public string Securityir { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityir | AwsProvider#securityir}

---

##### `Securitylake`<sup>Optional</sup> <a name="Securitylake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake"></a>

```csharp
public string Securitylake { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securitylake | AwsProvider#securitylake}

---

##### `Serverlessapplicationrepository`<sup>Optional</sup> <a name="Serverlessapplicationrepository" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository"></a>

```csharp
public string Serverlessapplicationrepository { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapplicationrepository | AwsProvider#serverlessapplicationrepository}

---

##### `Serverlessapprepo`<sup>Optional</sup> <a name="Serverlessapprepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo"></a>

```csharp
public string Serverlessapprepo { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapprepo | AwsProvider#serverlessapprepo}

---

##### `Serverlessrepo`<sup>Optional</sup> <a name="Serverlessrepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo"></a>

```csharp
public string Serverlessrepo { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessrepo | AwsProvider#serverlessrepo}

---

##### `Servicecatalog`<sup>Optional</sup> <a name="Servicecatalog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog"></a>

```csharp
public string Servicecatalog { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalog | AwsProvider#servicecatalog}

---

##### `Servicecatalogappregistry`<sup>Optional</sup> <a name="Servicecatalogappregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry"></a>

```csharp
public string Servicecatalogappregistry { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalogappregistry | AwsProvider#servicecatalogappregistry}

---

##### `Servicediscovery`<sup>Optional</sup> <a name="Servicediscovery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery"></a>

```csharp
public string Servicediscovery { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicediscovery | AwsProvider#servicediscovery}

---

##### `Servicequotas`<sup>Optional</sup> <a name="Servicequotas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas"></a>

```csharp
public string Servicequotas { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicequotas | AwsProvider#servicequotas}

---

##### `Ses`<sup>Optional</sup> <a name="Ses" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses"></a>

```csharp
public string Ses { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ses | AwsProvider#ses}

---

##### `Sesv2`<sup>Optional</sup> <a name="Sesv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2"></a>

```csharp
public string Sesv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sesv2 | AwsProvider#sesv2}

---

##### `Sfn`<sup>Optional</sup> <a name="Sfn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn"></a>

```csharp
public string Sfn { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sfn | AwsProvider#sfn}

---

##### `Shield`<sup>Optional</sup> <a name="Shield" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield"></a>

```csharp
public string Shield { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shield | AwsProvider#shield}

---

##### `Signer`<sup>Optional</sup> <a name="Signer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer"></a>

```csharp
public string Signer { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#signer | AwsProvider#signer}

---

##### `Sns`<sup>Optional</sup> <a name="Sns" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns"></a>

```csharp
public string Sns { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sns | AwsProvider#sns}

---

##### `Sqs`<sup>Optional</sup> <a name="Sqs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs"></a>

```csharp
public string Sqs { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sqs | AwsProvider#sqs}

---

##### `Ssm`<sup>Optional</sup> <a name="Ssm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm"></a>

```csharp
public string Ssm { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssm | AwsProvider#ssm}

---

##### `Ssmcontacts`<sup>Optional</sup> <a name="Ssmcontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts"></a>

```csharp
public string Ssmcontacts { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmcontacts | AwsProvider#ssmcontacts}

---

##### `Ssmincidents`<sup>Optional</sup> <a name="Ssmincidents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents"></a>

```csharp
public string Ssmincidents { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmincidents | AwsProvider#ssmincidents}

---

##### `Ssmquicksetup`<sup>Optional</sup> <a name="Ssmquicksetup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup"></a>

```csharp
public string Ssmquicksetup { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmquicksetup | AwsProvider#ssmquicksetup}

---

##### `Ssmsap`<sup>Optional</sup> <a name="Ssmsap" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap"></a>

```csharp
public string Ssmsap { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmsap | AwsProvider#ssmsap}

---

##### `Sso`<sup>Optional</sup> <a name="Sso" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso"></a>

```csharp
public string Sso { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sso | AwsProvider#sso}

---

##### `Ssoadmin`<sup>Optional</sup> <a name="Ssoadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin"></a>

```csharp
public string Ssoadmin { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssoadmin | AwsProvider#ssoadmin}

---

##### `Stepfunctions`<sup>Optional</sup> <a name="Stepfunctions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions"></a>

```csharp
public string Stepfunctions { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#stepfunctions | AwsProvider#stepfunctions}

---

##### `Storagegateway`<sup>Optional</sup> <a name="Storagegateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway"></a>

```csharp
public string Storagegateway { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#storagegateway | AwsProvider#storagegateway}

---

##### `Sts`<sup>Optional</sup> <a name="Sts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts"></a>

```csharp
public string Sts { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts | AwsProvider#sts}

---

##### `Swf`<sup>Optional</sup> <a name="Swf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf"></a>

```csharp
public string Swf { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#swf | AwsProvider#swf}

---

##### `Synthetics`<sup>Optional</sup> <a name="Synthetics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics"></a>

```csharp
public string Synthetics { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#synthetics | AwsProvider#synthetics}

---

##### `Taxsettings`<sup>Optional</sup> <a name="Taxsettings" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings"></a>

```csharp
public string Taxsettings { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#taxsettings | AwsProvider#taxsettings}

---

##### `Timestreaminfluxdb`<sup>Optional</sup> <a name="Timestreaminfluxdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb"></a>

```csharp
public string Timestreaminfluxdb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreaminfluxdb | AwsProvider#timestreaminfluxdb}

---

##### `Timestreamquery`<sup>Optional</sup> <a name="Timestreamquery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery"></a>

```csharp
public string Timestreamquery { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamquery | AwsProvider#timestreamquery}

---

##### `Timestreamwrite`<sup>Optional</sup> <a name="Timestreamwrite" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite"></a>

```csharp
public string Timestreamwrite { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamwrite | AwsProvider#timestreamwrite}

---

##### `Transcribe`<sup>Optional</sup> <a name="Transcribe" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe"></a>

```csharp
public string Transcribe { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribe | AwsProvider#transcribe}

---

##### `Transcribeservice`<sup>Optional</sup> <a name="Transcribeservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice"></a>

```csharp
public string Transcribeservice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribeservice | AwsProvider#transcribeservice}

---

##### `Transfer`<sup>Optional</sup> <a name="Transfer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer"></a>

```csharp
public string Transfer { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transfer | AwsProvider#transfer}

---

##### `Uxc`<sup>Optional</sup> <a name="Uxc" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc"></a>

```csharp
public string Uxc { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#uxc | AwsProvider#uxc}

---

##### `Verifiedpermissions`<sup>Optional</sup> <a name="Verifiedpermissions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions"></a>

```csharp
public string Verifiedpermissions { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#verifiedpermissions | AwsProvider#verifiedpermissions}

---

##### `Vpclattice`<sup>Optional</sup> <a name="Vpclattice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice"></a>

```csharp
public string Vpclattice { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#vpclattice | AwsProvider#vpclattice}

---

##### `Waf`<sup>Optional</sup> <a name="Waf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf"></a>

```csharp
public string Waf { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#waf | AwsProvider#waf}

---

##### `Wafregional`<sup>Optional</sup> <a name="Wafregional" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional"></a>

```csharp
public string Wafregional { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafregional | AwsProvider#wafregional}

---

##### `Wafv2`<sup>Optional</sup> <a name="Wafv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2"></a>

```csharp
public string Wafv2 { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafv2 | AwsProvider#wafv2}

---

##### `Wellarchitected`<sup>Optional</sup> <a name="Wellarchitected" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected"></a>

```csharp
public string Wellarchitected { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wellarchitected | AwsProvider#wellarchitected}

---

##### `Workmail`<sup>Optional</sup> <a name="Workmail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail"></a>

```csharp
public string Workmail { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workmail | AwsProvider#workmail}

---

##### `Workspaces`<sup>Optional</sup> <a name="Workspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces"></a>

```csharp
public string Workspaces { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspaces | AwsProvider#workspaces}

---

##### `Workspacesweb`<sup>Optional</sup> <a name="Workspacesweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb"></a>

```csharp
public string Workspacesweb { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspacesweb | AwsProvider#workspacesweb}

---

##### `Xray`<sup>Optional</sup> <a name="Xray" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray"></a>

```csharp
public string Xray { get; set; }
```

- *Type:* string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#xray | AwsProvider#xray}

---

### AwsProviderIgnoreTags <a name="AwsProviderIgnoreTags" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Aws;

new AwsProviderIgnoreTags {
    string[] KeyPrefixes = null,
    string[] Keys = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes">KeyPrefixes</a></code> | <code>string[]</code> | Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys">Keys</a></code> | <code>string[]</code> | Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable. |

---

##### `KeyPrefixes`<sup>Optional</sup> <a name="KeyPrefixes" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes"></a>

```csharp
public string[] KeyPrefixes { get; set; }
```

- *Type:* string[]

Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#key_prefixes | AwsProvider#key_prefixes}

---

##### `Keys`<sup>Optional</sup> <a name="Keys" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys"></a>

```csharp
public string[] Keys { get; set; }
```

- *Type:* string[]

Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keys | AwsProvider#keys}

---



